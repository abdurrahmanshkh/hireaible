import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const b = await chromium.launch({
  channel: process.platform === "win32" ? "chrome" : undefined,
});
const p = await b.newPage();
const svg = readFileSync("static/mark.svg", "utf8");
for (const n of [192, 512]) {
  await p.setViewportSize({ width: n, height: n });
  await p.setContent(
    '<body style="margin:17%;background:#faf9f6">' + svg + "</body>",
  );
  await p.screenshot({ path: "static/icon-" + n + ".png" });
}
await p.setViewportSize({ width: 1200, height: 630 });
await p.setContent(
  `<style>body{margin:0;background:#faf9f6;color:#152521;padding:72px 84px;font:600 34px Arial}svg{width:48px;vertical-align:middle;margin-right:12px}h1{font:700 96px/1 Georgia;letter-spacing:-4px;margin:74px 0 68px}em{color:#006657}footer{border-top:2px solid #006657;padding-top:24px;font:28px Arial;color:#006657}</style>${svg}hireaible<h1>Find your next role<br>in <em>Navi Mumbai.</em></h1><footer>Explore the demo &nbsp; · &nbsp; Fictional jobs, résumés and hiring decisions</footer>`,
);
await p.screenshot({ path: "static/preview.png" });
await b.close();
