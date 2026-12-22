import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
async function audit(page: Page) {
  const scan = await new AxeBuilder({ page }).analyze();
  expect
    .soft(scan.violations.map((v) => [v.id, v.nodes[0].target]))
    .toEqual([]);
}
test("studio, mobile preview and printable A4", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Resume Studio", { exact: true }).click();
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.screenshot({ path: "test-results/studio" + width + ".png" });
    await page.evaluate(() => window.scrollTo(0, 9999));
    await page.screenshot({ path: "test-results/end" + width + ".png" });
  }
  await audit(page);
  await page
    .getByLabel("Candidate name")
    .fill("Mira Shivani Chandrashekhar Deshmukh Shah");
  await page.pdf({ path: "test-results/resume.pdf", preferCSSPageSize: true });
  await page.getByLabel("Resume version").selectOption("General");
  await expect(page.getByLabel("Candidate name")).toHaveValue("Mira Shah");
  await page.getByText("Career lab", { exact: true }).click();
  for (const opt of ["Accounting", "Software"]) {
    await page.getByLabel("Career path").selectOption({ label: opt });
    await expect(page.getByText("0 of 3 roles covered")).toBeVisible();
    for (const box of await page.getByRole("checkbox").all()) await box.check();
    await expect(page.getByText("3 of 3 roles covered")).toBeVisible();
  }
});
test("workspace, hiring, immutable evidence, private notes and withdrawal", async ({
  page,
}) => {
  await page.goto("/demo/recruiter/");
  const workspace = page.getByLabel("Employer workspace");
  await workspace.selectOption("Pending Co");
  await expect(page.getByText(/Verification pending/)).toBeVisible();
  await workspace.selectOption("Quay Finance");
  await page.getByText("Create Ledger Trainee draft").click();
  await page.reload();
  await page.getByText("Publish opening").click();
  await page.getByText(/Open Ledger Trainee/).click();
  await page.getByLabel("When can you start?").selectOption("Immediately");
  await page.getByRole("checkbox").check();
  await page.getByText("Submit demo application").click();
  await page.getByText("View as recruiter →").click();
  await page.getByLabel("Private recruiter note").fill("Internal only");
  await workspace.selectOption("Ledger House");
  await expect(page.getByText("HA-003", { exact: false })).toHaveCount(0);
  await workspace.selectOption("Quay Finance");
  await page.getByText("Start review").click();
  await page.getByText("Invite to interview").click();
  await audit(page);
  await page.getByText("Find jobs").click();
  await page.getByText("Resume Studio", { exact: true }).click();
  await page.getByLabel("Candidate name").fill("Changed");
  await page.getByText("Applications", { exact: true }).click();
  await expect(page.getByText("Interview preparation")).toBeVisible();
  await page.getByText(/Ledger Trainee · Quay Finance/).click();
  await expect(page.getByText(/Mira Shah · When/)).toBeVisible();
  await expect(page.getByText("Internal only")).toHaveCount(0);
  page.on("dialog", (d) => d.accept());
  await page.getByText("Withdraw application").click();
  await expect(page.getByText(/Interview → Withdrawn/)).toBeVisible();
});
test("external intent, self-report and reminder", async ({ page }) => {
  await page.goto("/jobs/junior-java-developer-s1/");
  await page.getByText("Preview external application").click();
  await expect(page.getByText(/No application submitted/)).toBeVisible();
  await page.getByText("I applied externally").click();
  await page.goto("/");
  await page.getByText("Applications", { exact: true }).click();
  await page.getByLabel(/Follow-up reminder/).fill("2027-01-10");
  await page.reload();
  await expect(page.getByText(/Follow up with Banyan/)).toBeVisible();
});
test("prepared candidate and recruiter entry points", async ({
  page,
  context,
}) => {
  await page.goto("/demo/candidate/");
  await expect(page.getByLabel("Candidate name")).toHaveValue("Mira Shah");
  await page.getByText("Compare both versions").click();
  await expect(page.getByText(/Prepared a weekly/)).toBeVisible();
  await page.getByText("Review opening →").click();
  await expect(page.getByText("Submit demo application")).toBeVisible();
  const employer = await context.newPage();
  await employer.goto("/demo/recruiter/");
  await employer.getByText("Start review").click();
  await employer.getByText("Decline application").click();
  await employer.getByText("Find jobs").click();
  await expect(employer.getByText(/My application · Rejected/)).toBeVisible();
});
test("continuous curator to candidate to recruiter walkthrough", async ({
  page,
}) => {
  page.on("dialog", (d) => d.accept());
  await page.goto("/demo/curator/");
  await page.getByText("Review 25 rows →").click();
  await page.getByText("Select ready").click();
  await page.getByText("Publish selected (16)").click();
  await page.getByLabel("Demo role").selectOption("Candidate");
  await expect(page.getByText("22 openings")).toBeVisible();
  await page
    .getByRole("link", { name: /Accounts Assistant Ledger House/ })
    .click();
  await page.getByLabel("When can you start?").selectOption("Immediately");
  await page.getByRole("checkbox").check();
  await page.getByText("Submit demo application").click();
  await page.getByText(/View as recruiter/).click();
  await page.getByText("Start review").click();
  await page.getByText("Invite to interview").click();
  await page.getByLabel("Demo role").selectOption("Candidate");
  await page.getByRole("button", { name: "Applications", exact: true }).click();
  await expect(page.getByText("Interview preparation")).toBeVisible();
  await page.getByLabel("Demo role").selectOption("Curator");
  await expect(page.getByText("Build message (16)")).toBeVisible();
});
