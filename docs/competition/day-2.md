# Day 2 · Publishing and early hiring integration

## Local walkthrough

Run `npm run dev` and start with a fresh tab. The sample clock is 8 January 2027 in Navi Mumbai.

1. Open `/demo/curator/` and choose **Review 25 rows**. The five sources contain 16 ready roles, three duplicates, two expired records, two incomplete rows and two revisions. Inspect a revision before approving it. Changed values appear beside the previous facts.
2. Choose **Select ready** and publish. Repeat with the same selection. Expect 16 created and then zero. The single-notice flow uses the same Warehouse Associate ID. Publishing that notice first leaves 15 new roles in the batch.
3. Choose **Build message**, close Office Assistant and confirm the remaining 15 active links. Review all links, prepare an edition and mark it shared. Repeat in compact mode. This is a local record only.
4. Apply the Inventory Assistant correction. Inspect both edition histories, the roundup and the original job link. Inventory now reports at 11:00 IST. Warehouse and Dispatch still report at 09:30 IST.
5. Open `/jobs/accounts-assistant-s0/`. Review Mira’s sample evidence and consent, submit once and follow **View as recruiter**. Start review and choose an outcome. Return through **Find jobs** and open the application receipt.

## Design and scope

The desktop review queue keeps the source comparison beside the selected row. Narrow views stack a scrollable queue above the comparison. Status text, visible focus, native controls and the existing serif and sans-serif typography carry through to the message proof and application.

Only approved synthetic records can publish. Imported text and unsaved row edits stay in component memory. The sample selection, publications, corrections, closures, prepared editions and receipt use tab storage when available. A new visitor gets the original fictional records. Roundup URLs contain only ordered public sample codes. Private review state stays out of the link.

No WhatsApp handoff, real applications, production authorization or network persistence. Sample role switching demonstrates the workflow. The project owner will handle deployment from GitHub after completion. This supersedes the Day 1 release instructions.

## Verification

Run `npm run check`, `npm test`, `npm run build` and `npm run e2e`. The browser suite uses local static output, tests the 15 job URLs and checks the clipboard fallback. Review screenshots in the ignored test-results folder. Browser emulation and automated accessibility scans do not replace physical device and assistive technology testing.
