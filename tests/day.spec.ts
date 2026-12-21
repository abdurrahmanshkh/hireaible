import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("mobile review, correction, isolation and reset", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/demo/curator/");
  await page.getByText("Publish in demo").click();
  await expect(page.getByRole("alert")).toBeFocused();
  await page.getByPlaceholder("HH:MM").fill("09:30");
  await page.getByRole("checkbox").check();
  await page.getByText("Publish in demo").click();
  await page.getByRole("link", { name: "Warehouse Associate" }).click();
  await expect(page.getByText(/09:30 IST/)).toBeVisible();
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Warehouse Associate" }),
  ).toBeVisible();
  const other = await context.newPage();
  await other.goto("/");
  await expect(other.getByText("6 openings")).toBeVisible();
  await page.reload();
  await expect(page.getByText("7 openings")).toBeVisible();
  page.on("dialog", (d) => d.accept());
  await page.getByLabel("Reset demo").click();
  await expect(page.getByText("6 openings")).toBeVisible();
});
test("discovery", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("java");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.getByText("1 opening")).toBeVisible();
  await page.getByLabel("Save Junior Java Developer").click();
  await page.getByText("Saved (1)").click();
  await expect(page.getByText("1 saved opening")).toBeVisible();
});
test("visual acceptance", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if ([390, 1440].includes(width))
      await page.screenshot({ path: "test-results/" + width + ".png" });
  }
  await page.evaluate(() => window.scrollTo(0, 9999));
  await page.screenshot({ path: "test-results/bottom.png" });
  for (const route of [
    "/",
    "/demo/curator/",
    "/demo/recruiter/",
    "/jobs/warehouse-associate-j01/",
  ]) {
    await page.goto(route);
    await expect(page.locator("meta[name=robots]")).toHaveAttribute(
      "content",
      /noindex/,
    );
    const audit = await new AxeBuilder({ page }).analyze();
    expect
      .soft(audit.violations.map((v) => [v.id, v.nodes[0].target]))
      .toEqual([]);
  }
});
