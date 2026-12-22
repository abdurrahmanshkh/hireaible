import { test, expect, chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const mode of ["allow", "block"] as const) {
  test(
    "tour, privacy and reset with service workers " + mode,
    async ({ browser, baseURL }) => {
      const ctx = await browser.newContext({
        baseURL,
        serviceWorkers: mode,
        reducedMotion: "reduce",
        colorScheme: "dark",
      });
      const unexpected: string[] = [];
      ctx.on("request", (req) => {
        const u = new URL(req.url());
        if (
          u.origin !== baseURL ||
          req.method() !== "GET" ||
          u.pathname.startsWith("/api/")
        )
          unexpected.push(req.method() + " " + u);
      });
      const p = await ctx.newPage();
      await p.goto("/demo/tour/");
      await expect(p.getByText("All 25")).toBeVisible();
      await p.getByText("Select ready", { exact: true }).press("Enter");
      await p.getByText("Next chapter →").click();
      await expect(p.getByText("Publish selected (16)")).toBeVisible();
      await p.reload();
      await expect(p.getByText("2 / 7 · Prepare an edition")).toBeVisible();
      await p.getByText("Skip tour").click();
      await p.getByText("Resume tour").click();
      await expect(p.getByText("2 / 7 · Prepare an edition")).toBeVisible();
      await p.getByText("Explore features", { exact: true }).click();
      await p.getByRole("link", { name: "Apply", exact: true }).click();
      await expect(p.getByText("Submit demo application")).toBeDisabled();
      p.on("dialog", (d) => d.accept());
      await p.getByLabel("Reset demo").click();
      await expect(p.getByText("6 openings")).toBeVisible();
      await p.goto("/demo/curator/");
      await expect(p.getByText("Review 25 rows →")).toBeVisible();
      expect(unexpected).toEqual([]);
      await ctx.close();
    },
  );
}
test("offline shell, protected writes and reconnect", async ({
  page,
  context,
}) => {
  await page.goto("/jobs/accounts-assistant-s0/");
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await page.getByLabel("When can you start?").selectOption("Immediately");
  await page.getByRole("checkbox").check();
  await context.setOffline(true);
  await expect(page.getByText("Submit demo application")).toBeDisabled();
  await expect(page.getByRole("alert")).toBeVisible();
  await context.setOffline(false);
  await expect(page.getByText("Submit demo application")).toBeEnabled();
  await page.goto("/demo/curator/");
  await page.getByText("Review 25 rows →").click();
  await page.getByText("Select ready", { exact: true }).click();
  await context.setOffline(true);
  await expect(page.getByText("Publish selected (16)")).toBeDisabled();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "You’re offline" }),
  ).toBeVisible();
  await context.setOffline(false);
  await page.getByText("Try again").click();
  await expect(page.getByText("Publish selected (16)")).toBeVisible();
  expect(
    await page.evaluate(async () => {
      const c = await caches.open((await caches.keys())[0]);
      return (await c.keys()).map((r) => new URL(r.url).pathname);
    }),
  ).toEqual(["/offline.html"]);
});
test("storage denial and recovery instructions", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw new Error("disabled");
      },
    }),
  );
  await page.goto("/");
  await expect(page.getByText(/Temporary session/)).toBeVisible();
  await page.getByLabel("Save Accounts Assistant").click();
  await expect(page.getByText("Saved (1)")).toBeVisible();
});
test("small screen tour, low bandwidth and dark employer view", async ({
  page,
}) => {
  test.setTimeout(65000);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 100,
    downloadThroughput: 200000,
    uploadThroughput: 100000,
  });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  for (const path of ["tour", "recruiter", "candidate"]) {
    await page.goto("/demo/" + path + "/");
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 768, 1366]) {
      await page.setViewportSize({ width, height: 844 });
      await page.evaluate(() => scrollTo(0, 0));
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          path,
        )
        .toBeLessThanOrEqual(width);
      if (width === 390 || width === 1366)
        await page.screenshot({
          path: "test-results/" + path + width + ".png",
        });
    }
    await page.evaluate(() => scrollTo(0, 9999));
    await page.screenshot({ path: "test-results/" + path + "end.png" });
    const audit = await new AxeBuilder({ page }).analyze();
    expect
      .soft(audit.violations.map((v) => [v.id, v.nodes[0].target]))
      .toEqual([]);
  }
});
test("raw share metadata, manifest and local install icons", async ({
  request,
}) => {
  const html = await (await request.get("/jobs/accounts-assistant-s0/")).text();
  expect(html).toContain('og:title" content="Accounts Assistant');
  expect(html).toContain("noindex,nofollow");
  expect(html).not.toContain("JobPosting");
  const m = await (await request.get("/manifest.webmanifest")).json();
  expect(m.display).toBe("standalone");
  for (const icon of m.icons) {
    const bytes = await (await request.get(icon.src)).body();
    expect(bytes.readUInt32BE(16)).toBe(parseInt(icon.sizes));
  }
});
test("installability and safe worker update with a draft open", async ({
  baseURL,
}) => {
  const context = await chromium.launchPersistentContext("", {
    baseURL,
    channel: process.platform === "win32" ? "chrome" : undefined,
  });
  try {
    const page = await context.newPage();
    await page.goto("/demo/curator/");
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    const cdp = await context.newCDPSession(page);
    const { installabilityErrors: errors } = await cdp.send(
      "Page.getInstallabilityErrors",
    );
    expect(errors.map((e) => e.errorId)).toEqual([]);
    await page.getByPlaceholder("HH:MM").fill("09:30");
    await page.evaluate(async () => {
      await navigator.serviceWorker.register("/sw.js?rehearsal=2");
    });
    await expect(page.getByText(/Update available/)).toBeVisible();
    await expect(page.getByPlaceholder("HH:MM")).toHaveValue("09:30");
    expect(
      await page.evaluate(() =>
        navigator.serviceWorker.controller?.scriptURL.endsWith("/sw.js"),
      ),
    ).toBe(true);
  } finally {
    await context.close();
  }
});
test("guided hiring handoff and keyboard navigation", async ({ page }) => {
  await page.goto("/demo/tour/?step=5");
  await page.getByLabel("When can you start?").selectOption("Immediately");
  await page.getByRole("checkbox").press("Space");
  await page.getByText("Submit demo application").press("Enter");
  await page.getByText(/View as recruiter/).press("Enter");
  await expect(page.getByText(/6 \/ 7 ·/)).toBeVisible();
  await page.getByRole("button", { name: "Start review" }).press("Enter");
  await page.getByText("Invite to interview").press("Enter");
  await page.getByText("Next chapter →").press("Enter");
  await expect(page.getByText("Interview preparation")).toBeVisible();
});
