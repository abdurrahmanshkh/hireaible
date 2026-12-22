import { preview } from "vite";
import { chromium } from "playwright";
const server = await preview({
  preview: { host: "127.0.0.1", port: 4188, strictPort: true },
});
const b = await chromium.launch({
  channel: process.platform === "win32" ? "chrome" : undefined,
});
const size = { width: 1366, height: 900 };
const ctx = await b.newContext({
  viewport: size,
  recordVideo: { dir: "playwright-report/capture", size },
  baseURL: "http://127.0.0.1:4188",
});
const page = await ctx.newPage();
page.setDefaultTimeout(6000);
page.on("dialog", (d) => d.accept());
const button = (name) => page.getByRole("button", { name, exact: true });
const click = (name) => button(name).click();
const start = Date.now();
async function scene(t, caption, selector) {
  await page.waitForTimeout(Math.max(0, t * 1000 - (Date.now() - start)));
  if (selector)
    await selector.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.evaluate((text) => {
    let el = document.querySelector("#caption");
    if (!el) {
      el = document.createElement("div");
      el.id = "caption";
      el.style.cssText =
        "position:fixed;bottom:0;left:0;right:0;background:#102d25;color:white;padding:18px;text-align:center;font:22px system-ui;z-index:9999";
      document.body.append(el);
    }
    el.textContent = text;
  }, caption);
  console.log(t, caption);
}
try {
  await page.goto("/");
  await scene(
    0,
    "A community job board for Navi Mumbai. All people and openings in this demo are fictional.",
  );
  await scene(
    6,
    "Curators sort overlapping notices. Candidates need to know what to do after finding a role.",
  );
  await page.waitForTimeout(5300);
  await page.getByLabel("Demo role").selectOption("Curator");
  await click("Review 25 rows →");
  await scene(
    12,
    "Five sources become one review queue. Three walk-in roles share a notice.",
    button("All 25"),
  );
  await scene(
    20,
    "The desk checks for duplicates, expired dates and missing information.",
  );
  await click("Incomplete 2");
  await scene(
    26,
    "Incomplete rows stay out of publication.",
    page.locator(".sheet"),
  );
  await click("Duplicate 3");
  await scene(
    32,
    "Matching employer references flag repeat listings.",
    button("Duplicate 3"),
  );
  await click("All 25");
  await click("Select ready");
  await scene(37, "Only the 16 ready roles are selected.");
  await click("Publish selected (16)");
  await scene(41, "The first run creates 16 jobs. Repeating it creates none.");
  await click("Publish selected (16)");
  await scene(47, "One opening closes before the community message goes out.");
  await click("Build message (16)");
  await click("Close Office Assistant");
  await scene(
    50,
    "The stale link blocks copying until the curator confirms the remaining 15.",
    button("Confirm 15 active links"),
  );
  await click("Confirm 15 active links");
  await click("Prepare edition");
  const url = (await page.getByLabel("Message preview").inputValue())
    .split("\n")
    .filter((line) => line.startsWith("http"))[1];
  await scene(
    55,
    "Send individual job links or use a compact roundup. No messages leave this demo.",
  );
  await click("Compact roundup");
  await page.waitForTimeout(4400);
  await page.goto(url);
  await scene(
    60,
    "A candidate follows the Inventory Assistant link without signing in.",
  );
  await scene(
    66,
    "The venue, requirements and reporting time are together on the original notice.",
    page.getByText(/09:30 IST/),
  );
  await page.waitForTimeout(4300);
  await page.goto("/demo/candidate/");
  await scene(
    71,
    "Compare a resume with a vacancy and inspect the evidence behind each requirement.",
  );
  await scene(
    78,
    "The career lab models learning choices without changing the real resume.",
  );
  await click("Career lab");
  await page.getByLabel("Career path").selectOption({ label: "Software" });
  await scene(
    82,
    "Java and SQL alone cover none of these three local openings.",
  );
  await page.getByLabel("Simulate Spring Boot").check();
  await scene(
    86,
    "Adding Spring Boot covers one. Adding Docker covers all three.",
  );
  await page.getByLabel("Simulate Docker").check();
  await scene(90, "Coverage measures evidence, not the chance of being hired.");
  await page.waitForTimeout(2400);
  await page.goto("/jobs/accounts-assistant-s0/");
  await scene(
    93,
    "For a separate Ledger House role, the candidate selects what to share.",
    page.getByLabel("When can you start?"),
  );
  await page.getByLabel("When can you start?").selectOption("Immediately");
  await page.getByRole("checkbox").check();
  await scene(
    99,
    "Explicit consent creates one receipt and a saved copy of the submitted resume.",
  );
  await click("Submit demo application");
  await scene(
    104,
    "The recruiter reviews the same application and makes the decision.",
  );
  await page.getByText(/View as recruiter/).click();
  await scene(
    105,
    "The recruiter reviews the same application and makes the decision.",
    button("Start review"),
  );
  await click("Start review");
  await scene(110, "Recruiter notes stay out of the candidate view.");
  await click("Invite to interview");
  await scene(114, "The candidate now sees interview preparation first.");
  await click("Find jobs");
  await click("Applications");
  await scene(
    115,
    "From a community notice to a clear next step. No live accounts or paid APIs.",
  );
  await scene(119.6, "hireaible");
  await ctx.close();
  await page.video().saveAs("docs/competition/hireaible-demo.webm");
} finally {
  await b.close();
  await server.close();
}
