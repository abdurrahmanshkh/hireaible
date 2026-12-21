import { catalog, listings, link, type Job, type Session } from "./jobs";
export function active(s: Session, ids: string[]) {
  const all = listings(s);
  return [...new Set(ids)].flatMap((id) => all.filter((j) => j.id === id));
}
export const roundup = "/roundups/navi-mumbai-r01/";
const code = (j: Job) => j.id.split("-").at(-1)!;
export function collection(query: string) {
  const codes = [...new Set(query.slice(0, 1024).split(","))];
  return codes
    .flatMap((c) =>
      catalog.filter((j) => code(j) === c || j.id === c).map((j) => j.id),
    )
    .filter((id, i, ids) => ids.indexOf(id) === i);
}
export function compose(
  jobs: Job[],
  origin: string,
  title: string,
  intro: string,
  compact: boolean,
  limit = 3500,
) {
  const head = "*" + title.trim() + " · Demo*";
  const header = [head, intro.trim()].filter(Boolean).join("\n");
  if (compact)
    return [
      [
        header,
        jobs.length + " openings in Navi Mumbai",
        jobs.filter((j) => j.time).length + " walk-ins · Times in IST",
        origin + roundup + "?jobs=" + jobs.map(code).join(","),
      ].join("\n"),
    ];
  const parts: string[] = [];
  let part = header;
  jobs.forEach((j, i) => {
    const entry =
      i +
      1 +
      ". " +
      j.title +
      " · " +
      j.company +
      " · " +
      j.place +
      (j.time ? "\nWalk-in " + j.date + " · " + j.time + " IST" : "") +
      "\n" +
      origin +
      link(j);
    if (i && part.length + entry.length + 24 > limit) {
      parts.push(part);
      part = header;
    }
    part += "\n\n" + entry;
  });
  parts.push(part);
  return parts.map((p, i) =>
    parts.length === 1 ? p : "Part " + (i + 1) + "/" + parts.length + "\n" + p,
  );
}
export function download(name: string, content: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([content], { type: "text/plain;charset=utf-8" }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
