import { z } from "zod";

import {
  catalog,
  studio,
  notice,
  roles,
  jobs,
  batchJobs,
  byId,
  revisions,
} from "./fixtures";
export * from "./fixtures";
const ids = z.array(z.enum(catalog.map((j) => j.id))).max(catalog.length);
const rowNums = z.array(z.number().int().min(0).max(24)).max(25);
const profile = z.object({
  summary: z
    .string()
    .max(200)
    .default(
      "Commerce graduate focused on invoice reconciliation and accurate financial records.",
    ),
  experience: z
    .string()
    .max(300)
    .default(
      "Accounts intern · June–August 2026 · Checked vendor invoices and logged payment discrepancies.",
    ),
  credentials: z.string().max(120).default("Spreadsheet fundamentals · 2026"),
  languages: z.string().max(100).default("English, Hindi"),
  contact: z.boolean().default(true),
  educationFirst: z.boolean().default(false),
  name: z.string().max(90).default("Mira Shah"),
  degree: z.string().max(90).default("BCom · 2026"),
  skills: z.string().max(140).default("Excel, bookkeeping"),
  project: z
    .string()
    .max(450)
    .default("Reconciled ₹24,000 across 30 invoices using Excel formulas."),
  version: z.enum(["Accounts", "General"]).default("Accounts"),
});
const application = z.object({
  receipt: z.string(),
  answer: z.enum(["Immediately", "In two weeks"]),
  snapshot: profile,
  question: z.string(),
  events: z
    .array(
      z.enum(["Received", "Reviewing", "Interview", "Rejected", "Withdrawn"]),
    )
    .min(1)
    .max(4),
  note: z.string().max(300).default(""),
});
const workflow = z.object({
  step: z.number().int().min(1).max(7).default(1),
  guided: z.boolean().default(false),
  live: ids.default([]),
  closed: ids.default([]),
  updated: ids.default([]),
  chosen: rowNums.default([]),
  batch: z.boolean().default(false),
  selected: ids.default([]),
  editions: z
    .array(
      z.object({
        ids,
        signature: z
          .string()
          .max(16000)
          .refine((v) => {
            try {
              return z.array(z.string()).safeParse(JSON.parse(v)).success;
            } catch {
              return false;
            }
          }),
        updated: ids,
        shared: z.boolean(),
      }),
    )
    .max(20)
    .default([]),
  profile: profile.prefault({}),
  general: profile.prefault({
    version: "General",
    summary: "Graduate seeking an entry-level operations role.",
    project: "Prepared a weekly stock checklist for a student event.",
  }),
  workspace: z
    .enum(["Ledger House", "Quay Finance", "Pending Co"])
    .default("Ledger House"),
  drafts: z
    .record(
      z.string(),
      z.object({
        description: z.string().max(300),
        pay: z.string().max(60),
        question: z.string().max(120),
        published: z.boolean(),
      }),
    )
    .default({}),
  applications: z.record(z.string(), application).default({}),
  tracking: z
    .record(z.string(), z.enum(["Opened", "Applied", "Interview", "Closed"]))
    .default({}),
  reminders: z.record(z.string(), z.string().max(10)).default({}),
});
export const stateSchema = workflow.extend({
  published: z.boolean(),
  saved: z.array(z.enum(catalog.map((j) => j.id))).max(catalog.length),
  role: z.enum(roles),
  theme: z.enum(["System", "Light", "Dark"]),
});
export type Session = z.infer<typeof stateSchema>;
export function fresh(): Session {
  return {
    ...workflow.parse({}),
    published: false,
    saved: [],
    role: "Candidate",
    theme: "System",
  };
}
export function restore(raw: string | null): Session {
  try {
    return stateSchema.parse(JSON.parse(raw ?? ""));
  } catch {
    return fresh();
  }
}
export const fields = [
  "title",
  "company",
  "place",
  "venue",
  "date",
  "time",
] as const;
export type Draft = Record<(typeof fields)[number], string>;
export function validate(d: Draft) {
  return fields.filter((k) => d[k]?.trim() !== notice[k]);
}
export function publish(s: Session, d: Draft, reviewed: boolean) {
  if (s.role !== "Curator" || !reviewed || validate(d).length)
    throw Error("Review the notice before publishing");
  return { ...s, published: true };
}
export function listings(s: Session) {
  const extra = batchJobs.filter(
    (j) => s.live.includes(j.id) || (s.published && j === notice),
  );
  return [...studio.filter((j) => s.drafts[j.id]?.published), ...extra, ...jobs]
    .filter((j) => !s.closed.includes(j.id))
    .map((j) => resolve(s, j.id)!);
}
export function resolve(s: Session, id: string) {
  const job = studio.find((j) => j.id === id),
    d = s.drafts[id];
  if (job && d?.published)
    return { ...job, description: d.description, pay: d.pay };
  return (
    (s.updated.includes(id) && revisions.find((j) => j.id === id)) || byId(id)
  );
}
