import { managed, studio, listings, type Session, type Job } from "./jobs";
export type Profile = Session["profile"];
export const question = "When can you start?";
export function owns(s: Session, id: string) {
  return (
    s.role === "Recruiter" &&
    managed.some((j) => j.id === id && j.company === s.workspace)
  );
}
export function launch(s: Session, id: string) {
  const d = s.drafts[id];
  if (
    !owns(s, id) ||
    !studio.some((j) => j.id === id) ||
    !d ||
    d.published ||
    !d.description.trim() ||
    !d.pay.trim() ||
    !d.question.trim() ||
    s.closed.includes(id)
  )
    return false;
  d.published = true;
  return true;
}
export function submit(
  s: Session,
  id: string,
  answer: string,
  consent: boolean,
) {
  const i = managed.findIndex((j) => j.id === id);
  if (
    i < 0 ||
    !consent ||
    s.role !== "Candidate" ||
    s.applications[id] ||
    !s.profile.name.trim() ||
    !listings(s).some((j) => j.id === id) ||
    (answer !== "Immediately" && answer !== "In two weeks")
  )
    return false;
  s.applications[id] = {
    receipt: "HA-00" + (i + 1),
    snapshot: { ...s.profile },
    question: s.drafts[id]?.question ?? question,
    answer,
    note: "",
    events: ["Received"],
  };
  return true;
}
export function move(
  s: Session,
  id: string,
  next: "Reviewing" | "Rejected" | "Interview" | "Withdrawn",
) {
  const app = s.applications[id],
    last = app?.events.at(-1);
  if (!app || last === "Rejected" || last === "Withdrawn") return false;
  if (
    next === "Withdrawn"
      ? s.role !== "Candidate"
      : !owns(s, id) ||
        last !== (next === "Reviewing" ? "Received" : "Reviewing")
  )
    return false;
  app.events.push(next);
  return true;
}
export function evidence(p: Profile) {
  return [
    [
      "BCom",
      /\bb\.?com\b/i.test(p.degree)
        ? "Declared in education"
        : "Evidence missing",
    ],
    [
      "Excel basics",
      /\bexcel\b/i.test(p.project + " " + p.experience)
        ? "Project or experience mentions Excel · review example"
        : /\bexcel\b/i.test(p.skills)
          ? "Declared in skills"
          : "Evidence missing",
    ],
  ];
}
export function simulation(software: boolean, first: boolean, second: boolean) {
  const skills = software
    ? ["Spring Boot", "Docker"]
    : ["TallyPrime", "GST invoice preparation"];
  const titles = software
    ? ["Airoli Java Developer", "Vashi Backend Trainee", "Nerul Java Engineer"]
    : ["Accounts Assistant", "Billing Executive", "Junior Accountant"];
  const rows = titles.map((title, i) => ({
    title,
    missing: skills.filter(
      (_, k) => (i === k || i === 2) && !(k ? second : first),
    ),
  }));
  return { skills, rows, count: rows.filter((r) => !r.missing.length).length };
}
export function status(s: Session, j: Job) {
  return s.applications[j.id]?.events.at(-1) ?? s.tracking[j.id];
}
export function nextStep(s: Session, jobs: Job[]) {
  const interview = jobs.find((j) => status(s, j) === "Interview");
  if (interview)
    return "Prepare for " + interview.company + " · " + interview.title;
  const due = jobs
    .filter(
      (j) =>
        s.reminders[j.id] &&
        !["Rejected", "Closed", "Withdrawn"].includes(status(s, j) ?? ""),
    )
    .sort((a, b) => s.reminders[a.id].localeCompare(s.reminders[b.id]))[0];
  if (due) return "Follow up with " + due.company + " · " + s.reminders[due.id];
  if (jobs.some((j) => status(s, j) === "Reviewing"))
    return "Review your submitted examples before the recruiter responds";
  if (jobs.some((j) => ["Received", "Applied"].includes(status(s, j) ?? "")))
    return "Set a follow-up reminder";
  return "Compare your evidence with another role";
}
