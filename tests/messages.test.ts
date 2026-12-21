import { test, expect } from "vitest";
import { active, compose } from "../src/lib/messages";
import { batchJobs, fresh } from "../src/lib/jobs";
test("deduplicate and remove stale jobs, preserve complete entries and order", () => {
  const live = batchJobs.map((j) => j.id);
  const selected = active({ ...fresh(), live, closed: [live[15]] }, [
    ...live,
    live[0],
  ]);
  expect(selected).toHaveLength(15);
  const parts = compose(
    selected,
    "https://demo.example",
    "Jobs",
    "",
    false,
    500,
  );
  expect(parts.length).toBeGreaterThan(1);
  expect(parts.flatMap((p) => p.match(/https:\/\/\S+/g))).toEqual(
    selected.map((j) => "https://demo.example/jobs/" + j.id + "/"),
  );
  for (const p of parts) expect(p).toMatch(/\/$/);
  expect(
    compose(selected, "https://demo.example", "Jobs", "", true)[0].split("\n"),
  ).toHaveLength(4);
});
