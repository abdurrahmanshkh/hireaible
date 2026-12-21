import { z } from "zod";

import {
  catalog,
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
const workflow = z.object({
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
  application: z
    .object({
      receipt: z.literal("HA-001"),
      answer: z.enum(["Immediately", "In two weeks"]),
      evidence: z.literal("BCom · Excel invoice project"),
      events: z
        .array(z.enum(["Received", "Reviewing", "Interview", "Rejected"]))
        .min(1)
        .max(4),
    })
    .optional(),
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
  return [...extra, ...jobs]
    .filter((j) => !s.closed.includes(j.id))
    .map((j) => resolve(s, j.id)!);
}
export function resolve(s: Session, id: string) {
  return (
    (s.updated.includes(id) && revisions.find((j) => j.id === id)) || byId(id)
  );
}
