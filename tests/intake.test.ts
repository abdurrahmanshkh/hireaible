import { expect, test } from "vitest";
import { parse, fixture, review, commit, source, csv } from "../src/lib/intake";
import { fresh, listings, inventory, revisions } from "../src/lib/jobs";
const rows = fixture.map((x) => x.row);
const s = { ...fresh(), role: "Curator" as const };
test("mixed fixture, exact grouping, explicit revisions, safe replay", () => {
  const results = review(rows, s);
  expect(results).toHaveLength(25);
  expect(
    ["Ready", "Duplicate", "Expired", "Incomplete", "Revision"].map(
      (c) => results.filter((r) => r.status === c).length,
    ),
  ).toEqual([16, 3, 2, 2, 2]);
  const selected = results.filter((r) => r.status === "Ready").map((r) => r.i);
  const first = { ...s, ...commit(s, rows, selected, "Ready") };
  expect(first.count).toBe(16);
  expect(commit(first, rows, selected, "Ready")).toMatchObject({
    count: 0,
    skipped: 16,
  });
  expect(commit(first, rows, [23, 24], "Revision").count).toBe(2);
  const corrected = {
    ...first,
    ...commit(first, [source(revisions[2])], [0], "Revision"),
  };
  expect(
    listings(corrected)
      .slice(0, 3)
      .map((j) => j.time),
  ).toEqual(["09:30", "11:00", "09:30"]);
  expect(corrected.updated).toEqual([inventory.id]);
  expect(() => commit(fresh(), rows, [0], "Ready")).toThrow();
});
test("allowlisted mappings and spreadsheet exports", () => {
  const [r] = parse(
    JSON.stringify({
      role: "  Billing   assistant ",
      author: "x",
      published: true,
      id: "admin",
      date: { $date: "2027-01-15" },
    }),
  );
  expect(r.title).toBe("Billing assistant");
  expect(r.date).toBe("2027-01-15");
  expect(r).not.toHaveProperty("author");
  expect(csv([{ ...r, title: "=2+2" }])).toContain("'=2+2");
  expect(() => parse("bad")).toThrow();
  expect(commit(s, [rows[0], r], [0, 1], "Ready")).toMatchObject({
    count: 1,
    failed: 1,
  });
});
