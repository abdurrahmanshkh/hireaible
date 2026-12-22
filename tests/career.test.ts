import { expect, test } from "vitest";
import { fresh, internal, studio, managed, restore } from "../src/lib/jobs";
import {
  launch,
  move,
  owns,
  submit,
  simulation,
  nextStep,
  question,
} from "../src/lib/career";
test("both simulations exclude Pune and require both skills for the third role", () => {
  for (const tech of [true, false]) {
    expect(
      [0, 1, 2, 3].map((n) => simulation(tech, !!(n & 1), !!(n & 2)).count),
    ).toEqual([0, 1, 1, 3]);
  }
});
test("only active verified workspace can publish and review", () => {
  const s = fresh(),
    id = studio[1].id;
  s.drafts[id] = {
    pay: "₹20,000",
    description: "Reconcile invoices",
    question,
    published: false,
  };
  expect(submit(s, id, "Immediately", true)).toBe(false);
  s.role = "Recruiter";
  for (const w of ["Pending Co", "Ledger House"] as const) {
    s.workspace = w;
    expect(launch(s, id)).toBe(false);
    expect(owns(s, id)).toBe(false);
  }
  s.workspace = "Quay Finance";
  expect(launch(s, id)).toBe(true);
  s.role = "Candidate";
  expect(submit(s, id, "Immediately", true)).toBe(true);
  s.role = "Recruiter";
  s.workspace = "Ledger House";
  expect(move(s, id, "Reviewing")).toBe(false);
  s.workspace = "Quay Finance";
  expect(move(s, id, "Interview")).toBe(false);
  expect(move(s, id, "Reviewing")).toBe(true);
  expect(move(s, id, "Interview")).toBe(true);
  expect(move(s, id, "Interview")).toBe(false);
  s.role = "Candidate";
  s.reminders[id] = "2027-01-09";
  expect(nextStep(s, managed)).toContain("Prepare");
  expect(move(s, id, "Withdrawn")).toBe(true);
  expect(move(s, id, "Withdrawn")).toBe(false);
  expect(nextStep(s, managed)).not.toContain("Prepare");
});
test("required answers, consent, snapshot, duplicate and closure", () => {
  const s = fresh(),
    id = internal.id;
  expect(submit(s, id, "", true)).toBe(false);
  expect(submit(s, id, "Immediately", false)).toBe(false);
  s.closed.push(id);
  expect(submit(s, id, "Immediately", true)).toBe(false);
  s.closed = [];
  expect(submit(s, id, "Immediately", true)).toBe(true);
  expect(submit(s, id, "Immediately", true)).toBe(false);
  s.profile.name = "Changed";
  expect(restore(JSON.stringify(s)).applications[id].snapshot.name).toBe(
    "Mira Shah",
  );
});
