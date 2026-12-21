import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
async function audit(page: Page) {
  const result = await new AxeBuilder({ page }).analyze();
  expect
    .soft(result.violations.map((v) => [v.id, v.nodes[0].target]))
    .toEqual([]);
}
test("publish, resume, close, share and correct two editions", async ({
  page,
}) => {
  test.setTimeout(90000);
  page.on("dialog", (d) => d.accept());
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.goto("/demo/curator/");
  await click("Review 25 rows →");
  await click("Incomplete 2");
  await expect(page.getByText(/Missing facts/)).toBeVisible();
  await click("All 25");
  await page.getByLabel("Select row 1", { exact: true }).press("Space");
  await click("Undo selection");
  await click("Select ready");
  await page.reload();
  await expect(page.getByText("Publish selected (16)")).toBeVisible();
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.screenshot({ path: "test-results/q" + width + ".png" });
  }
  await audit(page);
  await click("Publish selected (16)");
  await expect(page.getByText(/16 created/)).toBeVisible();
  await click("Publish selected (16)");
  await expect(page.getByText(/0 created/)).toBeVisible();
  await click("Build message (16)");
  await click("Close Office Assistant");
  await expect(page.getByText("Copy text")).toBeDisabled();
  await click("Confirm 15 active links");
  const preview = page.getByLabel("Message preview");
  const links = (await preview.inputValue()).match(/https?:\/\/\S+/g)!;
  expect(new Set(links).size).toBe(15);
  for (const url of links)
    expect((await page.request.get(url)).ok()).toBeTruthy();
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await click("Copy text");
  await expect(preview).toBeFocused();
  await click("Prepare edition");
  await click("Mark as shared");
  await click("Compact roundup");
  const url = (await preview.inputValue()).split("\n").at(-1)!;
  await click("Prepare edition");
  await click("Mark as shared");
  await click("Apply time correction");
  await expect(page.getByText("2 affected editions")).toBeVisible();
  for (const i of [1, 2]) {
    const toggle = page.getByText("Edition " + i + " · Marked shared");
    await toggle.click();
    await expect(
      page.getByText(/Demo correction/).filter({ visible: true }),
    ).toHaveCount(1);
    await toggle.click();
  }
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 9999));
  await page.screenshot({ path: "test-results/proof.png" });
  await audit(page);
  await page.goto(url);
  await expect(page.getByText(/11:00 IST/)).toBeVisible();
  await page.getByText("Inventory Assistant").click();
  await expect(page.getByText(/11:00 IST/)).toBeVisible();
});
test("candidate receipt and recruiter outcome", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/jobs/accounts-assistant-s0/");
  const submit = page.getByText("Submit demo application");
  await expect(submit).toBeDisabled();
  await page.getByLabel("When can you start?").selectOption("Immediately");
  await page.getByRole("checkbox").check();
  await submit.click();
  await page.reload();
  await expect(page.getByText(/HA-001/)).toBeVisible();
  await page.getByText(/View as recruiter/).click();
  await page.getByText("Start review").click();
  await page.getByText("Invite to interview").click();
  await page.getByText("Find jobs").click();
  await page.getByText(/My application · Interview/).click();
  await expect(page.getByText(/invites you/)).toBeVisible();
  await audit(page);
});
test("row edits, undo and recovery after partial success", async ({ page }) => {
  page.on("dialog", (d) => d.accept());
  await page.goto("/demo/curator/");
  await page.getByText("Review 25 rows →").click();
  const edit = async (title: string) => {
    await page.getByText("Edit this row").click();
    await page.getByLabel("title", { exact: true }).fill(title);
    await page.getByText("Recheck row").click();
  };
  await edit("Incorrect");
  await page.getByText("Undo row edit").click();
  await edit("Incorrect");
  await page.getByLabel("Select row 1", { exact: true }).check();
  await page.getByLabel("Select row 2", { exact: true }).check();
  await page.getByText("Publish selected (2)").click();
  await expect(
    page.getByText("1 created · 0 skipped · 1 need review"),
  ).toBeVisible();
  await edit("Warehouse Associate");
  await page.getByText("Publish this row").click();
  await expect(page.getByText("Build message (2)")).toBeVisible();
});
