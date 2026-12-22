# Day 3 · Candidate and employer journeys

Run `npm run dev` and keep the connected walkthrough in one browser tab. This competition build uses fictional records only. A session is local to the tab. Role switching demonstrates access rules and does not provide production security.

## Continuous walkthrough

1. Visit `/demo/curator/`, review 25 rows, select ready rows and publish 16. Switch to Candidate. The board now has 22 openings.
2. Open Resume Studio. Compare the Accounts and General versions, adjust the selected version and inspect the BCom and Excel evidence beside the preview. Clear optional fields to omit them. Use Print / Save PDF and choose A4 without browser headers or footers.
3. Find the Ledger House Accounts Assistant opening. Choose the resume, verify the information, answer the availability question and consent to submit. The application keeps a separate copy of the selected resume.
4. Follow View as recruiter. Inspect the same receipt, add a fictional private note, start review and invite the applicant. Switch back to Candidate and open Applications. Interview preparation takes priority. Change the profile and verify the submitted resume still contains the original details. Withdrawal remains visible in the event history.
5. Return to Curator to see the retained selection. In Recruiter mode use Quay Finance to create a Ledger Trainee draft. Edit responsibilities, pay and the availability prompt. Publish and open the role as a candidate. Pending Co cannot publish or view applications.

## Independent previews

- A fresh visit to `/demo/candidate/` opens the studio with saved jobs and an example external application. A fresh `/demo/recruiter/` has a sample application ready for review. Existing sessions retain their own history.
- For external jobs, opening the local example and reporting an application are separate actions. Follow-up dates appear in the tab. There is no scheduled email or system notification.
- Career lab models Java and SQL or bookkeeping and spreadsheets. Each scenario has three location-eligible roles. Neither added skill covers zero roles, either one covers one, and both cover three. The Pune example stays excluded. Hypothetical evidence never enters a submitted resume.

## Verification

Run `npm run check`, `npm test`, `npm run build` and `npm run e2e`. The Playwright suite generates `test-results/resume.pdf` and studio screenshots. Extract the PDF text with a local reader and check the long name, dates, rupee symbol and section order. Automated accessibility scans and viewport emulation cover the demo screens. Physical devices and assistive technology require separate review.

The two employer templates, fixed sample email, explicit role choices and local status changes keep this release independent of real accounts, delivery services and paid APIs. No deployment is required during development.
