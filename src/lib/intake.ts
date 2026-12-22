import {
  batchJobs,
  jobs,
  studio,
  revisions,
  catalog,
  type Job,
} from "./fixtures";
import type { Session } from "./jobs";

const aliases = {
  ref: ["ref", "reference", "requisition"],
  title: ["role", "title"],
  company: ["employer", "company"],
  place: ["location", "place"],
  date: ["date", "deadline"],
  time: ["reporting time", "time"],
  venue: ["venue"],
  pay: ["salary", "pay"],
  url: ["url", "destination"],
};
type Column = keyof typeof aliases;
export type Row = Record<Column, string>;
const columns = Object.keys(aliases) as Column[];
const dateOf = (j: Job) =>
  j.date === "12 Jan 2027"
    ? "2027-01-12"
    : j.date === "15 Jan 2027"
      ? "2027-01-15"
      : "2027-01-18";
export function source(j: Job): Row {
  return {
    ref: "NM-" + (catalog.findIndex((k) => k.id === j.id) + 101),
    title: j.title,
    company: j.company,
    place: j.place,
    date: dateOf(j),
    time: j.time,
    venue: j.venue,
    pay: j.pay,
    url: j.time ? "" : "https://careers.example/jobs/" + j.id,
  };
}
function field(value: unknown) {
  if (
    value &&
    typeof value === "object" &&
    "$date" in value &&
    typeof value.$date === "string" &&
    /^\d{4}-\d\d-\d\d(T00:00:00(\.000)?Z)?$/.test(value.$date)
  )
    return value.$date.slice(0, 10);
  return typeof value === "string" || typeof value === "number"
    ? String(value).trim().replace(/\s+/g, " ")
    : "";
}
function normalize(obj: unknown): Row {
  if (!obj || typeof obj !== "object" || Array.isArray(obj))
    throw Error("Each row must be a job object.");
  const pairs = Object.entries(obj);
  return Object.fromEntries(
    columns.map((k) => [
      k,
      field(
        pairs.find(([name]) =>
          aliases[k].includes(name.trim().toLowerCase()),
        )?.[1],
      ),
    ]),
  ) as Row;
}
function table(text: string, sep: string) {
  const rows: string[][] = [];
  let row: string[] = [],
    cell = "",
    quoted = false;
  for (let i = 0; i <= text.length; i++) {
    const c = text[i] ?? "\n";
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (c === sep || c === "\n")) {
      row.push(cell);
      cell = "";
      if (c === "\n") {
        if (row.some((x) => x.trim())) rows.push(row);
        row = [];
      }
    } else cell += c;
  }
  if (quoted) throw Error("Close the quoted field.");
  const [head, ...body] = rows;
  return body.map((values) => {
    if (values.length !== head.length)
      throw Error("Every row needs the same number of columns as the header.");
    return Object.fromEntries(head.map((k, i) => [k, values[i]]));
  });
}
export function parse(text: string): Row[] {
  if (text.length > 100000) throw Error("Use up to 100 KB of sample text.");
  text = text.replace(/^[ \n\r\uFEFF]+|[ \n\r]+$/g, "").replace(/\r\n?/g, "\n");
  let raw: unknown[];
  if (/^[\[{]/.test(text)) {
    const data = JSON.parse(text);
    raw = Array.isArray(data) ? data : [data];
  } else if (/^https?:\/\//i.test(text))
    raw = text.split(/\n(?=https?:\/\/)/i).map((block) => {
      const [url, ...lines] = block.split("\n");
      return {
        url,
        ...Object.fromEntries(
          lines.map((l) => [l.split(":")[0], l.slice(l.indexOf(":") + 1)]),
        ),
      };
    });
  else raw = table(text, text.includes("\t") ? "\t" : ",");
  if (!raw.length || raw.length > 25)
    throw Error("Include a header and 1 to 25 sample rows or a JSON array.");
  return raw.map(normalize);
}
export function csv(rows: Row[], sep = ",") {
  const encode = (x: string) =>
    '"' + (/^\s*[=+\-@]/.test(x) ? "'" : "") + x.replaceAll('"', '""') + '"';
  return [
    columns.join(sep),
    ...rows.map((r) => columns.map((c) => encode(r[c])).join(sep)),
  ].join("\n");
}
const original = batchJobs.map(source);
const duplicate = original.slice(3, 6);
const expired = original.slice(6, 8).map((r) => ({ ...r, date: "2027-01-06" }));
const incomplete = [
  { ...original[9], url: "" },
  { ...original[10], company: "" },
];
export const samples = [
  {
    label: "Walk-in notice · 3 roles",
    text: JSON.stringify(
      original.slice(0, 3).map((r) => ({ ...r, date: { $date: r.date } })),
    ),
  },
  { label: "CSV · 6 roles", text: csv(original.slice(3, 9)) },
  { label: "Table · 5 roles", text: csv(original.slice(9, 14), "\t") },
  {
    label: "Pasted notices · 2 roles",
    text: original
      .slice(14)
      .map(
        (r) =>
          r.url +
          "\n" +
          columns
            .filter((k) => k !== "url")
            .map((k) => k + ": " + r[k])
            .join("\n"),
      )
      .join("\n"),
  },
  {
    label: "Follow-up file · 9 rows",
    text: JSON.stringify([
      ...duplicate,
      ...expired,
      ...incomplete,
      ...revisions.slice(0, 2).map(source),
    ]),
  },
];
export const fixture = samples.flatMap((s) =>
  parse(s.text).map((row) => ({ row, label: s.label })),
);
export const categories = [
  "Ready",
  "Duplicate",
  "Expired",
  "Incomplete",
  "Revision",
  "Blocked",
  "Published",
] as const;
function matches(row: Row, j: Job) {
  const trusted = source(j);
  return columns.every((k) => trusted[k] === row[k]);
}
export function classify(row: Row, prior: Row[], s: Session) {
  const target = catalog.find(
    (j) =>
      !studio.includes(j) &&
      source(j).ref === row.ref &&
      j.company === row.company,
  );
  const result = (status: (typeof categories)[number], reason: string) => ({
    status,
    reason,
    target,
  });
  if (
    !row.title ||
    !row.company ||
    !row.place ||
    !row.date ||
    (!row.url && !(row.time && row.venue))
  )
    return result(
      "Incomplete",
      "Missing facts or application instructions. Request evidence.",
    );
  if (
    !/^\d{4}-\d\d-\d\d$/.test(row.date) ||
    !Number.isFinite(Date.parse(row.date)) ||
    new Date(row.date).toISOString().slice(0, 10) !== row.date
  )
    return result("Blocked", "Invalid calendar date.");
  if (row.date < "2027-01-08")
    return result("Expired", "Deadline passed before 8 Jan 2027.");
  if (!target)
    return result(
      "Blocked",
      "No matching approved sample source. Review only.",
    );
  if (prior.some((p) => matches(p, target)) && matches(row, target))
    return result("Duplicate", "Same employer and requisition in this batch.");
  if (s.closed.includes(target.id))
    return result("Blocked", "Closed. Reopening needs a new review.");
  const update = revisions.find((j) => j.id === target.id && matches(row, j));
  if (update && (jobs.includes(target) || s.live.includes(target.id)))
    return s.updated.includes(target.id)
      ? result("Published", "Revision already applied.")
      : result("Revision", "Compare the changed facts before approval.");
  if (!matches(row, target))
    return result(
      "Blocked",
      "Source differs. Resolve against the approved notice.",
    );
  if (jobs.includes(target)) return result("Duplicate", "Already listed.");
  if (s.live.includes(target.id) || (target === batchJobs[0] && s.published))
    return result("Published", "Already listed in this tab.");
  return result("Ready", "Checked against the sample notice.");
}
export function review(rows: Row[], s: Session) {
  return rows.map((row, i) => ({
    ...classify(row, rows.slice(0, i), s),
    row,
    i,
  }));
}
export function commit(
  s: Session,
  rows: Row[],
  selected: number[],
  intent: "Ready" | "Revision",
) {
  if (s.role !== "Curator") throw Error("Curator required");
  let count = 0,
    skipped = 0,
    failed = 0;
  const live = [...s.live],
    updated = [...s.updated];
  for (const i of new Set(selected)) {
    if (!rows[i]) {
      failed++;
      continue;
    }
    const { target, status } = classify(rows[i], rows.slice(0, i), {
      ...s,
      live,
      updated,
    });
    if (!target || status !== intent) {
      if (status === "Published" || status === "Duplicate") skipped++;
      else failed++;
      continue;
    }
    if (intent === "Ready") live.push(target.id);
    else updated.push(target.id);
    count++;
  }
  return { live, updated, count, skipped, failed };
}
