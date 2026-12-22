import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const read = (p) => readFileSync("build/" + p, "utf8");
const version = JSON.parse(read("_app/version.json")).version;
writeFileSync("build/sw.js", read("sw.js").replace("__VERSION__", version));
const domain =
  process.env.PUBLIC_SITE_ORIGIN ||
  "https://" +
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ||
      process.env.VERCEL_URL ||
      "hireaible-demo-nm.vercel.app");
const origin = new URL(domain);
if (origin.protocol !== "https:" || origin.origin !== domain)
  throw Error("Expected an HTTPS origin without trailing slash");
const pages = readdirSync("build", { recursive: true }).filter((p) =>
  p.endsWith("index.html"),
);
if (pages.length < 30) throw Error("Missing prerendered pages");
for (const file of pages) {
  const raw = read(file);
  const title =
    raw.match(/<title>([^<]+)<\/title>/)?.[1] || "Explore hireaible";
  const desc =
    "Explore fictional Navi Mumbai jobs, compare resume evidence and follow a hiring decision. No sign-in required.";
  const html = raw.replace(
    "</head>",
    `<meta name="description" content="${desc}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${domain}/preview.png"><meta property="og:image:alt" content="hireaible · Navi Mumbai fictional job demo"><meta name="twitter:card" content="summary_large_image"></head>`,
  );
  writeFileSync("build/" + file, html);
  for (const tag of [
    "noindex",
    "og:title",
    "og:image",
    "og:description",
    "twitter:card",
    "manifest.webmanifest",
  ])
    if (!html.includes(tag)) throw Error(file + " missing " + tag);
  if (/JobPosting|service_role|sk-proj-|sb_secret_|api.openai.com/i.test(html))
    throw Error("Unexpected live marker in " + file);
}
for (const file of readdirSync("build", { recursive: true }).filter((p) =>
  p.endsWith(".js"),
))
  if (
    /service_role|sk-proj-|sb_secret_|api.openai.com|api.anthropic.com/i.test(
      read(file),
    )
  )
    throw Error("Unexpected live marker in " + file);
console.log(
  "Verified " + pages.length + " static demo pages and client bundles",
);
