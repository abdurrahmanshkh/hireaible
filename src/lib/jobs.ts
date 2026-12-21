import { z } from "zod";

export const roles = ["Candidate", "Recruiter", "Curator"] as const;
export const notice = {
  id: "warehouse-associate-j01",
  title: "Warehouse Associate",
  company: "Harbour Logistics",
  place: "Vashi",
  mode: "Walk-in",
  pay: "₹22,000 / month",
  date: "12 Jan 2027",
  time: "09:30",
  venue: "Hall B, Harbour Training Centre, Vashi",
  description:
    "Check inbound deliveries, label stock and help the dispatch team prepare orders.",
  requirement: "Class 12 · Freshers welcome",
  color: 0,
};
export type Job = typeof notice;
export const jobs: Job[] = [
  [
    "Accounts Assistant",
    "Ledger House",
    "Vashi",
    "Full-time",
    "₹25,000 / month",
    "Reconcile invoices and maintain the monthly sales ledger.",
    "BCom · Excel basics",
  ],
  [
    "Junior Java Developer",
    "Banyan Systems",
    "Airoli",
    "Hybrid",
    "₹4.5 lakh / year",
    "Build and test small APIs with the platform team.",
    "Java, SQL and Spring Boot",
  ],
  [
    "Customer Support Associate",
    "Coral Desk",
    "Nerul",
    "Walk-in",
    "₹23,000 / month",
    "Resolve order queries and document customer feedback.",
    "Hindi and English · Freshers welcome",
  ],
  [
    "Graphic Design Intern",
    "Paperkite Studio",
    "Belapur",
    "Internship",
    "₹15,000 / month",
    "Design campaign layouts and prepare print artwork.",
    "Portfolio of two design projects",
  ],
  [
    "Operations Trainee",
    "Anchor Works",
    "Vashi",
    "Full-time",
    "₹24,000 / month",
    "Track vendor shipments and prepare dispatch reports.",
    "Class 12 · Freshers welcome",
  ],
  [
    "Product Design Intern",
    "Fieldnote",
    "Airoli",
    "Internship",
    "₹18,000 / month",
    "Prototype accessible layouts and test them with the design team.",
    "Figma · Student projects accepted",
  ],
].map(([title, company, place, mode, pay, description, requirement], i) => ({
  title,
  company,
  place,
  mode,
  pay,
  description,
  requirement,
  id: title.toLowerCase().replaceAll(" ", "-") + "-s" + i,
  color: i + 1,
  date: mode === "Walk-in" ? "12 Jan 2027" : "18 Jan 2027",
  time: mode === "Walk-in" ? "10:00" : "",
  venue: mode === "Walk-in" ? "Coral Learning Hall, Nerul" : "",
}));
export const catalog = [...jobs, notice];
export const stateSchema = z.object({
  published: z.boolean(),
  saved: z.array(z.enum(catalog.map((j) => j.id))).max(catalog.length),
  role: z.enum(roles),
  theme: z.enum(["System", "Light", "Dark"]),
});
export type Session = z.infer<typeof stateSchema>;
export function fresh(): Session {
  return { published: false, saved: [], role: "Candidate", theme: "System" };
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
  return s.published ? [notice, ...jobs] : jobs;
}
