# Day 4 · Competition release candidate

## Release scope

The release candidate includes the three connected demo roles, seven guided chapters, installation metadata, offline recovery, update protection, original sharing artwork and a [captioned 119.64-second local recording](hireaible-demo.webm). The recording uses local sample links. Start a clean walkthrough at `/demo/tour/`. Chapter links use only a public step number. Skipping does not create a submission or mark any task complete.

The Git history starts the project plan at 2790150. Day 1 foundation work is at 6c49be8 and Day 2 publishing at a09207c. The current working tree includes Day 3 and Day 4 together. Preserve the actual commit dates when publishing. The original project name and prior website predate this competition implementation.

## What was exercised locally

- Production-mode static output with 32 prerendered pages and local Open Graph artwork. The build checks crawler directives and known live-service markers. The preview server reads the final output directory.
- Fresh curator, candidate and recruiter sessions. The connected walkthrough retains 16 published roles, an application receipt and the employer decision. The distribution scenario removes a closed role and preserves 15 job links.
- Normal and blocked service workers, restricted storage, offline reload, reconnection and retained selection. Only the offline explanation is stored in worker Cache Storage. There is no background sync. Unsaved pasted data and form edits can be lost on reload.
- Chromium emulation at phone, tablet and desktop widths. Dark mode, reduced motion, network throttling, keyboard controls, axe checks and PDF text extraction. Screenshots and PDFs are generated under ignored test-results.
- The tour is a separate guided route. On the phone, open the chapter list when needed. Buttons remain labeled when the current chapter or theme changes.

## Owner deployment and final checks

1. Include all new source files, scripts, tests, root configuration, assets, documentation and the recording in Git. Keep generated build, dependencies, credentials and local test results excluded.
2. Follow the root README for GitHub import. Confirm the intended project and URL before release. The previous public deployment does not contain these changes.
3. In a signed-out browser check HTTPS, no authentication prompt, noindex headers, the preview image, manifest, icons, service worker, deep links and a fresh reset. Use a real Android device and available iOS device for browser installation, scrolling, form entry, sharing and offline recovery. Check screen-reader announcements and browser zoom.
4. Walk through all seven chapters in one tab. Check the recording against the public experience. Preserve the deployment URL and Git revision with submission evidence. Submit before the participant deadline.
5. If a release breaks the demo, restore the last known good deployment and check the same public URLs. Close old tabs before retesting worker activation. If an incompatible worker persists, publish a replacement at the same path that retires only hireaible public caches. Never purge unrelated browser storage.

No Vercel deployment, real-device test, live hosting rollback, challenge submission or production backend activation was performed during this local release pass.
