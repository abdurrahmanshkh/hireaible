import { test, expect } from "vitest";
import {
  fresh,
  restore,
  notice,
  publish,
  listings,
  fields,
} from "../src/lib/jobs";
const curator = { ...fresh(), role: "Curator" as const };
test("requires review and curator", () => {
  for (const role of ["Recruiter", "Candidate"] as const)
    expect(() => publish({ ...curator, role }, notice, true)).toThrow();
  expect(() => publish(curator, notice, false)).toThrow();
});
test.each(fields)("blocks missing or unsupported %s", (key) => {
  for (const value of ["", "fake"])
    expect(() => publish(curator, { ...notice, [key]: value }, true)).toThrow();
});
test("session isolation, replay and corruption", () => {
  const s = publish(curator, notice, true);
  expect(
    listings(publish(s, notice, true)).filter((j) => j.id === notice.id),
  ).toHaveLength(1);
  expect(listings(fresh())).not.toContain(notice);
  expect(restore("broken")).toEqual(fresh());
  expect(restore(JSON.stringify({ ...s, role: "admin" }))).toEqual(fresh());
  expect(restore(JSON.stringify(s))).toEqual(s);
});
