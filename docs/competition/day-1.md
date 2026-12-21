# 21 December 2026 · Day 1

## C01 baseline
At 2790150 the clean main branch contains only .gitattributes and the planning document. The name and prior site hireaible.vercel.app predate this build. No older code, assets, accounts, data or integrations are used. The participant reports a 28 November workshop and submission before 28 December. Record actual Git dates and deployment evidence separately.

Build a separate static synthetic demo only. Never supply production keys. Real accounts, privileged operations and database access require a separate future build. No shared login, real job submissions or outbound messages.

The original fictional Harbour Example Logistics notice has a Warehouse Associate walk-in in Vashi on 12 January 2027 at 09:30 IST. Scenario clock is 8 January. Missing reporting time must block approval. Publishing twice must produce exactly one session record. Public sample links show the original fictional notice without any visitor changes.

## Design decision
Compared a separate block per job against a ruled timetable using the same notice. Repeating venue and date in large blocks would push subsequent roles below the fold. Use aligned facts on desktop and place the time under the role on phones. Keep search and the first job immediately visible.

## C02–C04 and B01 evidence

- New public site https://hireaible-demo-nm.vercel.app/ deployed as dpl_HzgLW2nQ3f1Krti5x14GdeA3MWQj. Signed-out Chrome returned 200 with noindex, nofollow. The curator published the sample, followed its detail link and saw seven openings. An independent browser context still saw six.
- Nine Vitest cases passed, including a fresh PGlite database with a test substitute for Supabase auth.uid(). This proves the initial database constraints and replay logic locally. Live Supabase Auth and tenant policies remain pilot work.
- Three Playwright tests passed. Axe scanned four routes. Inspected desktop opening, scrolled desktop and mobile screenshots. Tested index overflow at 320, 360, 390, 768, 1024 and 1440. Width emulation does not establish physical device compatibility.
- Svelte checks reported zero errors or warnings. Production-mode guard rejected PUBLIC_APP_ENV=production. GitHub Actions execution awaits push.
- Codex used adapter-static to keep the preview independent of backend services. The bridge illustration and mark are original SVGs. Font and icon licenses ship in static/licenses.txt.

## Reproduce

Use Node 22.18 or the CI target Node 26. Run npm ci, npm run check, npm test, npm run build and npm run e2e. Playwright uses installed Chrome on Windows and Chromium on Linux. Use npm run dev for local development.

For release copy deploy/vercel.json into the freshly generated build directory. Link only that directory to hireaible-demo-nm under abdurrahmanshkh, verify the linked project name and deploy only that directory. Keep Vercel local metadata and environment files ignored. Never link the repository root to the prior site.
