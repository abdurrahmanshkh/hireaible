# hireaible

A fictional Navi Mumbai job board for the Build with Codex challenge. Curators reconcile notices and prepare community messages, candidates compare evidence and track applications, and employers review the same submitted record.

[Watch the two-minute walkthrough](docs/competition/hireaible-demo.webm) · [Release checklist](docs/competition/day-4.md) · [Product plan](HIREAIBLE_PLAN.md)

## Try it locally

Use Node 22.18 or a compatible newer LTS with npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Start at `/demo/tour/` for the seven chapters. Explore independently at `/`, `/demo/candidate/`, `/demo/curator/` and `/demo/recruiter/`. A fresh tab without an opener starts an independent session. Use **Reset** to discard changes. Keep the same tab when switching roles to follow a single application.

This static competition build is public and uses fictional information. Do not enter personal information or supply secrets. The employer selector demonstrates permissions locally. Anyone with browser access can inspect tab storage. No real job is published, no message is sent and no reminder runs outside the app. The database experiments in `supabase/` are not part of the deployed site.

## Verify a release

```sh
npm run check
npm test
npm run build
npm run e2e
npm run preview
```

Playwright uses installed Chrome on Windows. On Linux install Playwright Chromium with its dependencies before running browser tests. The build validates the static output. Preview serves that same output. Rebuild after changes. Recreate the captioned walkthrough with `node scripts/walkthrough.mjs` after a successful build with Playwright FFmpeg available.

## GitHub deployment

Import this repository into the intended Vercel demo project from its root. The root `vercel.json` chooses the static build, `npm run build`, output `build`, directory URLs and response headers. Keep project overrides disabled. No API keys or database connection are needed. Do not use the historical Day 1 manual deployment procedure.

For a custom domain, set `PUBLIC_SITE_ORIGIN` to its HTTPS origin without a trailing slash before building. Otherwise the build uses the Vercel project production URL, then the deployment URL, then the Day 1 demo hostname for local builds. Verify the deployed image and routes before submission. Keep deployment protection off for the public challenge URL only. The synthetic demo stays noindex.

## Implementation

SvelteKit and TypeScript with static prerendering, local fonts, Zod session validation, Vitest, Playwright and axe. Original demo records use 8 January 2027 as their scenario date. See the [Day 1](docs/competition/day-1.md), [Day 2](docs/competition/day-2.md) and [Day 3](docs/competition/day-3.md) notes for earlier design decisions and test evidence.
