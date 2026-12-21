# hireaible — Product architecture and implementation plan

**Revised development baseline approved on 20 December 2026 · Planning only · One developer working with Codex**

The four-day schedule below governs competition delivery. Section 21 groups tickets by dependency and effort. Keep the original ticket IDs, estimates, acceptance criteria and release gates for tracking. The 60, 80 and 100 hours are effort estimates. The production roadmap continues after submission.

The participant confirmed the 28 November workshop, open project choice and a requirement to build with Codex, deploy and submit before 28 December 2026. This settles the planning dates in sections 2 and 29. Keep the originality disclosure and check any specific submission conditions at handoff. The initial checkout contained only `.gitattributes` at commit `445c4a1`.

**Source brief** — `hireaible_Codex_Plan_Mode.md`. Research and provider limits reflect the planning date. Recheck them at launch. Approval covers planning only.

## Revised competition plan

**Public demo.** Keep [the no-login demo](#72-public-demo-and-guided-tour) available for résumé readers, judges and prospective users after the contest. Every released user-facing feature needs a prepared example.

**Design applies every day.** Use [the design workflow in section 5.7](#57-design-workflow-and-visual-review) for every interface ticket, including the 60-hour fallback, pilot and production releases.

| Milestone | Date |
|---|---|
| Workshop attended | 28 November 2026 |
| Today | 20 December 2026 |
| Development sprint | 21–24 December |
| Testing and refinement | 25 December |
| Target submission | 26 December |
| Emergency buffer | 27 December |
| Submission deadline | Before 28 December |

The original product architecture, production requirements and long-term roadmap remain intact.

### 1. Revised development strategy

Your availability changes how aggressively we can execute the plan.

I recommend targeting the **80-hour feature set**, protecting the 60-hour core and pursuing stretch features when actual progress supports them.

The original estimates already anticipated Codex assistance. A three-to-four-day working build is plausible, although completing every production requirement within that period would carry substantial risk.

We can accelerate development through parallel Codex tasks, shared contracts and continuous integration.

| Responsibility | Codex | You |
|---|---|---|
| Architecture implementation | Primary | Review |
| Database migrations and policies | Primary | Review |
| Interface development | Primary | Visual approval |
| Business logic | Primary | Validate behavior |
| Automated tests | Primary | Review failures |
| Debugging | Primary | Report observed problems |
| Mobile usability | Assist | Primary |
| Infrastructure configuration | Assist | Authorize where required |
| Final acceptance | Assist | Primary |

### 2. Four-day implementation sprint

#### Day 1 — Monday, 21 December
**Foundation and first working deployment**

- Initialize the independent SvelteKit application.
- Establish the original visual identity and responsive design system.
- Configure testing, CI and deployment.
- Implement the synthetic demonstration environment.
- Define the database schema and shared domain types.
- Build public job discovery and detail foundations.
- Implement the first manual curator publication workflow.
- Deploy the initial working version.

**End-of-day acceptance**

- Separate public deployment works.
- A curator can publish a valid opportunity.
- Visitors can open its job page.
- Invalid publication is blocked.
- Demonstration sessions are isolated.
- The interface works on mobile.

#### Day 2 — Tuesday, 22 December
**Publishing operations and early integration**

- Implement bulk intake and field normalization.
- Build source review and duplicate reconciliation.
- Implement publication, revisions and corrections.
- Implement WhatsApp messages and roundup generation.
- Establish the first connected candidate-to-employer application workflow.

**End-of-day acceptance**

- The 25-row fixture produces the expected review categories.
- Exactly 16 new jobs are published.
- Repeating publication creates zero additional jobs.
- One closure leaves 15 valid share links.
- A synthetic candidate can submit to an authorized internal job.
- A recruiter can review that application and communicate an outcome.

This early integration is important because it exposes architectural problems before the final development day.

#### Day 3 — Wednesday, 23 December
**Candidate experience and employer functionality**

- Progressive candidate profiles.
- Resume Studio and PDF export.
- Requirement-by-requirement evidence comparison.
- Spring Boot and Docker simulation.
- Equivalent non-software career guidance.
- Application tracking and reminders.
- Employer job creation.
- Applicant inbox.
- Hiring status transitions.
- Interview preparation and next actions.

**End-of-day acceptance**

- All three launch journeys work continuously.
- A candidate can produce a usable resume.
- Application snapshots remain unchanged after profile edits.
- Employer decisions appear in the candidate's application history.
- Career guidance responds to changes in application status.

#### Day 4 — Thursday, 24 December
**Complete the release candidate**

- Improve visual consistency and responsive behavior.
- Complete essential loading, empty, failure and recovery states.
- Implement PWA installation and safe offline behavior.
- Complete public sharing previews and metadata.
- Improve accessibility and keyboard navigation.
- Complete demonstration reset and onboarding.
- Review authorization boundaries.
- Run integrated regression tests.
- Deploy the release candidate.

**End-of-day acceptance**

- All essential workflows are integrated.
- No unfinished controls are presented as working features.
- No paid inference dependency exists.
- The product can be demonstrated from a fresh browser session.
- No release-blocking security or functional issue remains known.

**Feature freeze begins at the end of Day 4.**

---

### 3. Testing and submission

#### Friday, 25 December — Dedicated QA

Reserve this day for independent verification.

| Area | Required verification |
|---|---|
| Curator | Imports, duplicates, revisions, retries and sharing |
| Candidate | Resume, evidence, applications and next actions |
| Employer | Publishing, review and communicated decisions |
| Security | Session isolation, permissions and private data boundaries |
| Mobile | Physical Android and available iOS devices |
| Accessibility | Keyboard, contrast, zoom and screen-reader behavior |
| Performance | Slow network, document processing and initial loading |
| Reliability | Refresh, repeated actions, interrupted operations and reset |
| Deployment | Public accessibility, correct headers and no accidental indexing |

Fix critical and high-priority issues before considering additional functionality.

#### Saturday, 26 December — Submission

- Finalize the production build of the competition deployment.
- Verify from an independent browser and device.
- Confirm all demonstration journeys.
- Complete repository documentation.
- Document how Codex contributed to the project.
- Prepare screenshots and the two-minute walkthrough.
- Record the original project history and earlier brand disclosure.
- Complete the actual submission requirements.
- Preserve submission confirmation.

#### Sunday, 27 December — Contingency

Reserve this day for genuine problems involving deployment, submission, accessibility or critical bugs.

Avoid introducing new product features at this stage.

### 4. Parallel Codex execution strategy

When implementation is explicitly authorized, I recommend using parallel Codex agents for independent workstreams.

| Workstream | Responsibility |
|---|---|
| Main engineering agent | Architecture, integration, domain contracts and release management |
| Agent 1 | Database, authentication and security policies |
| Agent 2 | Curator desk, ingestion and distribution |
| Agent 3 | Candidate experience, Resume Studio and employer interfaces |

Establish common types, database contracts, design tokens and file ownership before parallel development.

The main engineering agent remains responsible for reviewing and integrating every workstream.

Parallel development can reduce elapsed time considerably. Integration and verification still need dedicated attention.

### 5. Competition feature priorities

With your increased availability, I would aim higher than the conservative fallback.

| Feature | Priority |
|---|---|
| Original, polished responsive interface | Essential |
| Bulk curator publishing desk | Essential |
| Duplicate detection and reconciliation | Essential |
| WhatsApp distribution and correction | Essential |
| Public job discovery | Essential |
| Candidate profile | Essential |
| Resume Studio | Essential |
| Explainable career guidance | Essential |
| What-if evidence simulation | Essential |
| Internal application workflow | Essential |
| Recruiter workspace | Essential |
| Human hiring decisions | Essential |
| Isolated demonstration identities | Essential |
| PWA installation | High |
| Database-backed integration proof | High |
| Public preview generation | High |
| Advanced filters and comparisons | High |
| AI-assisted public job extraction | Conditional |
| OCR and XLSX imports | Stretch |
| Additional resume templates | Stretch |
| Advanced interview scheduling | Stretch |

Real personal-data intake remains subject to the previously defined production safeguards.

### 6. What changes in the original plan

| Original assumption | Revised decision |
|---|---|
| Four weeks of development | Four-day intensive development sprint |
| Approximately 20 hours per week | Concentrated daily availability |
| Competition dates unconfirmed | Workshop on 28 November, submission before 28 December |
| Participant rules awaiting clarification | Open project selection confirmed by you |
| Weekly integration milestones | Daily deployable milestones |
| Final testing during Week 4 | Dedicated testing on 25–26 December |
| Production architecture | Unchanged |
| Long-term product vision | Unchanged |
| Existing website isolation | Unchanged |
| Production privacy and security requirements | Unchanged |

The competition timeline should encourage faster implementation without forcing us to discard the capabilities that make **hireaible** valuable after the competition.

---

### 7. Plan review

The major product and architectural decisions are sufficiently defined to begin development once you authorize it.

My recommendation is to aim for a compelling, functional product across all three user journeys, with particular emphasis on the two features that can distinguish hireaible from conventional job portals:

- **The curator's ability to transform fragmented recruitment information into reviewed, shareable opportunities.**
- **The candidate's ability to understand exactly what action would improve their readiness for relevant jobs.**

Those are strong demonstration moments grounded in problems you have personally encountered.

The complete production roadmap remains preserved beyond December.

## Product plan contents

- [1. Executive recommendation](#1-executive-recommendation)
- [2. Research findings and resolved technical conflicts](#2-research-findings-and-resolved-technical-conflicts)
- [3. Product strategy and success criteria](#3-product-strategy-and-success-criteria)
- [4. Product information architecture](#4-product-information-architecture)
- [5. Product design specification](#5-product-design-specification)
- [6. System architecture](#6-system-architecture)
- [7. Competition sandbox architecture](#7-competition-sandbox-architecture)
- [8. Database design](#8-database-design)
- [9. Identity and authorization](#9-identity-and-authorization)
- [10. Database access and transaction contracts](#10-database-access-and-transaction-contracts)
- [11. Curator publishing desk](#11-curator-publishing-desk)
- [12. WhatsApp distribution specification](#12-whatsapp-distribution-specification)
- [13. Candidate workspace and Resume Studio](#13-candidate-workspace-and-resume-studio)
- [14. Explainable matching and career guidance](#14-explainable-matching-and-career-guidance)
- [15. Employer product and hiring workflow](#15-employer-product-and-hiring-workflow)
- [16. AI strategy and provider evaluation](#16-ai-strategy-and-provider-evaluation)
- [17. SEO, public previews and organic distribution](#17-seo-public-previews-and-organic-distribution)
- [18. PWA, accessibility and performance](#18-pwa-accessibility-and-performance)
- [19. Security, privacy and operational readiness](#19-security-privacy-and-operational-readiness)
- [20. Numerical infrastructure and cost plan](#20-numerical-infrastructure-and-cost-plan)
- [21. One-month competition implementation plan](#21-one-month-competition-implementation-plan)
- [22. Post-competition implementation backlog](#22-post-competition-implementation-backlog)
- [23. Testing and traceability](#23-testing-and-traceability)
- [24. Monitoring, backup and recovery](#24-monitoring-backup-and-recovery)
- [25. Production migration and original hostname continuity](#25-production-migration-and-original-hostname-continuity)
- [26. Risk register](#26-risk-register)
- [27. Two-minute competition demonstration](#27-two-minute-competition-demonstration)
- [28. Release checklists](#28-release-checklists)
- [29. Smallest safe first implementation task](#29-smallest-safe-first-implementation-task)
- [30. Final planning assessment](#30-final-planning-assessment)

## 1. Executive recommendation

Build **hireaible** as an Indian employment platform connecting three activities that currently happen separately:

- Discovering and distributing trustworthy opportunities.
- Helping candidates understand and improve their readiness for specific jobs.
- Helping employers collect applications, review evidence and communicate decisions.

The most important architectural decision is to make **verified job information the foundation of the entire product**.

A correctly structured opportunity can power public discovery, WhatsApp distribution, resume alignment, career guidance, application forms, recruiter reviews and search engine visibility. Every improvement to that foundation benefits multiple parts of the product.

The first development workflow should therefore be the **curator publishing desk**, exactly as the brief specifies.

### Recommended technical direction

| Area | Decision |
|---|---|
| Application | SvelteKit 3 with Svelte 5 and strict TypeScript |
| Architecture | Modular monolith with independent domain modules |
| Design | Tailwind CSS, accessible Svelte primitives and custom design tokens |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth with Google OAuth and TOTP MFA |
| Search | PostgreSQL full-text search, aliases and trigram similarity |
| Documents | Structured resume data, local extraction and controlled PDF export |
| Career guidance | Explainable deterministic rules |
| AI | Optional editorial assistance after benchmarking |
| Competition deployment | Separate free deployment with isolated synthetic sessions |
| Pilot deployment | Independent environment with real authentication and database policies |
| Production | Verified hosting eligibility, recovery capability and privacy controls |
| Mobile | Responsive web application with progressive PWA support |
| Testing | Vitest, database policy tests, Playwright, axe and physical devices |

### The three release boundaries

| Release | Intended audience | What it demonstrates |
|---|---|---|
| **Competition release** | Judges and public visitors | All three journeys with working interactions and synthetic information |
| **Controlled live pilot** | Your communities, invited adult candidates and selected employers | Real opportunity publishing, accounts, applications and operational processes |
| **Production releases** | Broader Indian audience | Reliable recruitment operations, deeper career guidance, organic discovery and sustainable hosting |

**The competition release is a demonstration of the complete product direction.** Its limited development budget should determine which capabilities are implemented first, without becoming a permanent restriction on the product.

---

## 2. Research findings and resolved technical conflicts

The following distinctions apply throughout this plan.

- **Verified** means supported by current official documentation.
- **Requirement** means established by your product brief.
- **Proposal** means a recommended engineering or product decision.
- **Estimate** means a planning assumption that requires measurement.
- **Launch gate** means a condition that must be checked before the affected release.

### 2.1 Build with Codex eligibility

The [official GeeksforGeeks challenge overview](https://www.geeksforgeeks.org/build-with-codex) confirms an invitation-based program for working technology professionals, a live 90-minute build session, certification through successful submission and a separate month-long competition.

The public overview does not establish all the conditions needed to confirm this particular project's eligibility.

| Question | Research result | Planning response |
|---|---|---|
| Can an existing brand name be reused? | Unverified | Retain **hireaible**, disclose the original site and obtain the participant rules |
| Can an existing product concept be independently reimplemented? | Unverified | Document independent development and original assets |
| What constitutes the permitted development window? | Invitation-specific information remains necessary | Use relative weeks until dates are confirmed |
| Can planning precede the permitted period? | Unverified | Disclose preparation dates and avoid implementation before eligibility is established |
| Are a public repository, video and social post mandatory? | The overview refers to a live repository and public post, but detailed requirements remain unclear | Prepare evidence for all three |
| Are particular APIs or technologies compulsory? | No such condition established by the public overview | Demonstrate meaningful Codex-assisted engineering without requiring production inference |

#### Recommended originality record

At implementation time, maintain a small evidence directory containing:

- Initial repository state and commit history.
- Declaration of the earlier website and existing name.
- Design decisions and architecture records.
- Dated implementation milestones.
- Codex-assisted engineering decisions.
- Test evidence and deployment history.
- Original fixture and asset provenance.
- Final demonstration recording.

Do not retroactively present pre-existing work as competition work.

The initial repository appears suitable as a clean starting point, subject to the competition's actual timing rules. If its existing commit is disallowed, create a fresh sibling repository during the permitted period.

The legacy site remains completely untouched during the challenge.

### 2.2 Current technology recommendations

| Technology | Current finding | Recommendation |
|---|---|---|
| SvelteKit | Version 3 is released. The release listing currently includes 3.5.3. | Start with the current stable 3.x release |
| Svelte | Current release listing includes 5.62.0 | Use Svelte 5 conventions |
| TypeScript | SvelteKit 3 requires TypeScript 6 | Strict TypeScript 6 |
| Vite | SvelteKit 3 requires at least 8.0.12 | Current compatible Vite 8 release |
| Node.js | Node 26 is LTS and Vercel's current default | Pin Node 26.x, verify package compatibility |
| Tailwind | Official SvelteKit integration uses the Vite plugin | Tailwind 4 with application tokens |
| Zod | Zod 4 is stable | Use shared validation contracts |
| Supabase | PostgreSQL, Auth, Storage, database functions and scheduling satisfy the proposed architecture | Retain Supabase |
| Testing | Playwright supports browser automation and axe integration | Use Vitest and Playwright together |

Check the precise compatible versions when development begins and commit a lockfile.

A significant change from older SvelteKit tutorials is that Kit 3 moves application configuration into the Vite plugin, changes library alias conventions and updates service worker and environment APIs. Avoid generating the project from outdated Kit 2 examples.

Official references include [SvelteKit 3 migration requirements](https://svelte.dev/docs/kit/migrating-to-sveltekit-3), [SvelteKit releases](https://github.com/sveltejs/kit/releases), [Svelte releases](https://github.com/sveltejs/svelte/releases), [Vercel Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [Tailwind's SvelteKit guide](https://tailwindcss.com/docs/installation/framework-guides/sveltekit) and [Zod 4](https://zod.dev/v4).

### 2.3 Important conflicts and their resolutions

| Conflict | Resolution |
|---|---|
| A production recruitment system exceeds 80 focused hours | Deliver a complete synthetic demonstration and retain a separately estimated production backlog |
| Judges need privileged-looking workflows without privileged access | Provide isolated synthetic identities with no connection to real platform administration |
| Supabase Free may pause during judging | Keep the demonstration independent of a continuously available database |
| Public discovery requires SEO while synthetic listings must remain excluded | Make the competition deployment globally `noindex` and activate eligible production metadata later |
| AI quotas are uncertain | Ensure every essential operation works with no inference provider |
| Duplicate-free descriptions conflict with Google's full-description requirement | Render structured facts once in the visible interface and compose a complete equivalent description for eligible structured data |
| Resumes and applications must remain historically accurate while allowing deletion | Preserve immutable versions during authorized retention, with a controlled lawful erasure process |
| Signed file URLs can outlive revoked membership | Reauthorize sensitive downloads on every request |
| WhatsApp sharing requires fresh information and browser activation | Validate first, then provide a fresh explicit Copy or Share action |
| An employer's verification does not guarantee a particular vacancy | Track organization verification and listing verification separately |
| A ₹0 deployment may be unsuitable for commercial hiring | Treat free hosting as an eligibility and capacity decision at each release |
| Same-host continuity conflicts with competition isolation | Use a separate competition origin and plan a later authorized production promotion |

---

## 3. Product strategy and success criteria

### 3.1 Product thesis

**hireaible should help someone take the next useful step towards employment.**

For a candidate, that step might be applying to an eligible opening, correcting a resume, preparing for an interview or developing evidence for a missing requirement.

For a curator, it might be verifying 16 opportunities from one collection of notices.

For an employer, it might be identifying the evidence they need to discuss with an applicant and communicating an outcome.

The product's success should be measured through completed useful actions, accuracy and time saved.

### 3.2 Zero-employer launch

The platform should remain valuable before the first employer registers.

The initial supply loop is:

```mermaid
flowchart LR
    A[Trusted sources] --> B[Curator review]
    B --> C[Published opportunities]
    C --> D[WhatsApp communities]
    D --> E[Public job pages]
    E --> F[Apply externally]
    E --> G[Check requirements]
    G --> H[Improve resume or evidence]
    F --> I[Track progress]
    H --> I
    I --> J[Next useful action]
```

Your existing community relationships provide a potential distribution channel after the competition, subject to permission and the rules governing the release.

The opportunity supply does not initially depend on recruiter acquisition.

### 3.3 Proposed pilot metrics

These are targets to evaluate during a pilot. They are not measured results.

| Metric | Initial target |
|---|---:|
| Time to review a representative 25-row batch | 20 minutes or less |
| Reviewed publishing time compared with the existing manual process | At least 50% improvement |
| Duplicate creations after repeated publication | 0 |
| Unapproved or fabricated critical facts published | 0 |
| Closed jobs offered as active applications | 0 |
| Candidate completion of a chosen useful action | At least 60% of observed onboarding sessions |
| Candidate understanding of the recommended action | At least 80% in moderated usability tests |
| Completed internal application after starting | At least 70%, measured with sufficient sample size |
| Duplicate internal submissions | 0 |
| Employer review time | Measure against an agreed manual baseline |
| Initial employer response | Target within 72 hours |
| Cross-organization data exposure | 0 |
| Private content sent to hosted AI | 0 |
| Pilot infrastructure expenditure | ₹0 target, subject to eligibility |

Do not display funnel percentages or market demand figures when the underlying sample is too small to support them.

### 3.4 Scope by release

**Usability standard.** Give each person a clear answer to “What changed, who needs to act and what can I do now?” Use the same verified role facts throughout. Keep personal evidence and employer notes private.

| Person | Example task and acceptance condition | Delivery |
|---|---|---|
| Candidate | Open a forwarded walk-in link without signing in. Find the corrected time in IST, venue, required documents, contact permissions and last check together. Clearly mark unknowns. Provide selectable text and a print view. If the role closes, suggest a relevant live alternative or explain that none is available. | C04, C07, P06–P08 |
| Employer | Preview the candidate form using a filled fictional profile. Ask only for missing role-specific facts, show why each is needed and make a CV optional when structured evidence suffices. Before sending an update, preview the recipient, public message and next step separately from private notes. | C08–C10, H04–H06 |
| Curator | Compare the changed source line with the published time. Show affected jobs, batches and shared editions before confirming. Update one role, preserve its link and prepare a correction for each affected edition without retyping the notice. | C06–C07, P05–P07 |

Keep application instructions and reporting available without installing the PWA. Give a candidate with no employment history a path using coursework, volunteering or a practical example. Explain missing evidence without blocking an application on a recommendation. Offer a clearly labeled help route for accessibility needs without requiring a medical explanation.

At pilot review, observe at least three people per role using fictional records, including mobile and assistive technology users across the group. Record completion without coaching, time, mistakes and points of confusion. Ask each person what changed and who can see it. Fix and retest any mistaken deadline, unintended disclosure or blocked core task. Treat the small sample as qualitative feedback.

| Capability | Competition | Live pilot | Production evolution |
|---|---|---|---|
| Curator publishing | Working synthetic batches | Persistent source desk | Authorized feed synchronization |
| Distribution | Working message generation and preview | Reviewed sharing and correction workflow | Editions, branded posters and templates |
| Job discovery | Synthetic search and public detail | Real approved openings | Expanded taxonomy and organic landing pages |
| Candidate profile | Synthetic progressive profile | Private structured profile | Richer evidence and imports |
| Resume Studio | One functional template | Versioned, reviewed resumes | DOCX, additional templates and bilingual output |
| Career guidance | Deterministic recommendations | Personalized rules and weekly actions | Expanded learning and interview preparation |
| Internal applications | Working sandbox transaction | Verified employers and real snapshots | Richer forms and hiring operations |
| Employer review | Evidence review and status changes | Protected workspaces | Interview coordination and scorecards |
| Authentication | Isolated demonstration actors | Google OAuth, MFA and invitations | Additional reviewed sign-in methods |
| AI | Disabled | Disabled by default | Optional benchmarked editorial tools |
| SEO | Globally excluded | Controlled indexing | Full eligible job search integration |
| PWA | Manifest and safe offline experience in the standard build | Installation and update testing | Refined offline capabilities |

#### Non-negotiable requirements

- Truthful information and source provenance.
- Three complete demonstrated journeys.
- Safe separation of real and synthetic data.
- Human hiring decisions.
- No fabricated applications or delivery confirmations.
- Stable links and explicit closure behavior.
- No dependency on a paid inference service.
- Authorization, privacy and accessibility appropriate to the release.
- A working mobile experience.

#### Features to cut first under time pressure

1. AI experiments.
2. OCR and multi-file extraction.
3. Additional resume templates.
4. Advanced analytics.
5. Graphical recruiter boards.
6. Automatic feed synchronization.
7. Notification providers.
8. Advanced installation features.
9. Decorative motion and extensive visual customization.

The functional publishing, candidate and recruiter journeys remain protected.

---

## 4. Product information architecture

### 4.1 Public navigation

| Area | Routes and responsibilities |
|---|---|
| Home | `/` — search, recently checked jobs, useful collections |
| Jobs | `/jobs`, `/jobs/[slug-id]` |
| Employers | `/employers`, `/companies/[slug-id]` |
| Collections | `/roundups/[slug-id]` |
| Hiring events | `/events/[slug-id]` |
| Resume tools | `/resume`, `/resume/check` |
| Career guidance | `/career-guides`, `/career-guides/[slug]` |
| Private job comparison | `/compare-job` |
| Product information | `/about`, `/contact`, `/updates` |
| Safety and support | `/trust`, `/report`, `/help` |
| Policies | `/privacy`, `/terms`, `/accessibility` |
| Installation | `/install` |
| Authentication | `/sign-in`, `/auth/callback`, `/auth/recover` |

### 4.2 Candidate workspace

- `/me` — next actions and progress.
- `/me/profile` — structured career profile.
- `/me/resumes` — resume versions and exports.
- `/me/saved` — saved jobs and comparisons.
- `/me/applications` — internal and external applications.
- `/me/applications/[id]` — application history.
- `/me/plan` — weekly development plan.
- `/me/interviews` — preparation and schedule.
- `/me/preferences` — goals, alerts and privacy.
- `/me/data` — export and deletion controls.

### 4.3 Employer workspace

- `/org/[orgId]` — pending reviews and important actions.
- `/org/[orgId]/verification`.
- `/org/[orgId]/jobs`.
- `/org/[orgId]/jobs/new`.
- `/org/[orgId]/jobs/[id]/edit`.
- `/org/[orgId]/jobs/[id]/applicants`.
- `/org/[orgId]/applications/[id]`.
- `/org/[orgId]/interviews`.
- `/org/[orgId]/members`.
- `/org/[orgId]/settings`.

Organization identity remains explicit in every employer route.

### 4.4 Curator and administration

- `/desk` — daily publishing workspace.
- `/desk/sources`.
- `/desk/inbox`.
- `/desk/batches/[id]`.
- `/desk/jobs`.
- `/desk/recheck`.
- `/desk/distribution`.
- `/desk/reports`.
- `/admin/organizations`.
- `/admin/moderation`.
- `/admin/taxonomy`.
- `/admin/audit`.
- `/admin/operations`.

The curator workspace should eventually support everyday publishing without requiring unrestricted platform administration.

---

## 5. Product design specification

### 5.1 Visual identity

**Design requirement.** Give hireaible a modern, distinctive identity that carries from a shared job link to the final hiring decision. Make the public pages feel like a carefully edited local jobs publication. Give each workspace a layout shaped by its most frequent task.

**Proposed visual signature.** Take inspiration from the way a local timetable makes places and times easy to compare. Pair a strong lowercase masthead and expressive serif role titles with thin rules and precisely aligned dates. In a walk-in roundup, let three roles share one venue heading while each keeps its own reporting time. On a phone, put the time immediately beneath its role. On correction, show the previous and revised time in words beside that role alone.

Carry the same typography and alignment into job details, roundup previews and public share artwork. Keep WhatsApp text plain and accessible. Avoid oversized marketing banners, decorative badges, repeated feature cards, gradient glows, fake metrics, robot imagery and generic stock office photos.

The public experience should feel trustworthy, readable and useful. The authenticated experience should emphasize clarity, density and control.

#### Proposed design tokens

| Token | Light | Dark |
|---|---|---|
| Background | `#FAF9F6` | `#101816` |
| Surface | `#FFFFFF` | `#17221F` |
| Primary text | `#152521` | `#F0F5F2` |
| Secondary text | `#52635D` | `#B5C6BE` |
| Primary action | `#006657` | `#70DCC4` |
| Deadline emphasis | `#994600` | `#FFBC80` |
| Error | `#B42318` | `#FFACA5` |
| Border | `#D8E0DC` | `#374A43` |

These are proposed starting colors. Validate every foreground/background and interactive state against WCAG contrast requirements before approval.

#### Typography

- Editorial headings — Source Serif 4 or an equivalent licensed serif.
- Interface and body — Inter or an equivalent highly legible sans.
- Indian scripts — appropriate Noto families, loaded only when needed.
- Wordmark — original lowercase **hireaible** typography.
- Body text — 16px minimum for regular content.
- Secondary information — 14px with sufficient contrast.
- Page titles — approximately 32–44px on desktop and 26–32px on phones.
- Form controls — at least 44px practical touch height.

Use an 8px spacing scale, restrained borders and modest corner radii.

Support light, dark and system appearance. Honor reduced motion and avoid unnecessary transitions.

Use two primary typefaces, with script-specific fallbacks for missing glyphs. Start with 14px metadata, 16px body and 22px section headings, plus the page title and wordmark. Use tabular numerals for time and pay. Keep controls at least 44 × 44 CSS pixels with 8px between adjacent touch targets. Keep native scrolling and limit feedback motion to brief changes of 140–240ms. Respect reduced motion.

### 5.2 Homepage

The primary experience begins with finding a job.

```text
hireaible              Jobs   Employers   Resume   Sign in

Find work that fits your next step.

[ Role, skill or company       ] [ Location     ] [ Search ]

Freshers   Internships   Walk-ins   Remote   Recently added

Recently checked opportunities

Accounts Assistant                     Vashi
Example employer · Full-time
Monthly salary disclosed · Apply externally
Checked today                                      View job →

Customer Support Associate             Nerul
Example employer · Walk-in
12 January · Reporting time confirmed              View job →

More opportunities →
```

The actual product should display authentic live listings. The competition version must clearly indicate that its opportunities are fictional.

### 5.3 Screen contracts

| Screen | Main experience | Mobile behavior | Critical failure handling |
|---|---|---|---|
| Jobs index | Search, filters, relevance and recency | Filter sheet, clear active chips | Explain zero results and suggest removable filters |
| Job detail | Facts, requirements, source, route and next action | Single column with sticky primary action | Closed or stale information replaces the apply action |
| Shared deep link | Immediately readable public job | Opens without login | Preserve safe return after authentication |
| Profile editor | Progressive, optional sections | One section at a time | Preserve drafts and identify unsaved changes |
| Resume editor | Editor and preview | Switch between editing and preview | Keep last valid version after export failure |
| Evidence comparison | Requirement, evidence and explanation | Expand one requirement at a time | Missing data is labeled unknown |
| Applications | Status, source and next action | Timeline and clear status labels | Distinguish self-reported and employer events |
| Recruiter inbox | Filters, list and applicant details | List followed by detail | Recheck membership before sensitive actions |
| Batch editor | Source, validation and editable rows | One role at a time | Row-level errors and retry |
| Distribution | Selection, message preview and differences | Full-screen editable preview | Preserve all generated text if sharing fails |

### 5.4 Narrow-screen batch review

```text
← Batch 024                    8 of 25

Needs evidence                  2 issues

[ Source ] [ Details ] [ Validation ]

Warehouse Associate
Harbour Example Logistics

Source excerpt
"Reporting time 09:30, Vashi branch..."

Role
[ Warehouse Associate                ]

Application method
[ Walk-in                         ▾  ]

Venue
[                                    ]
Required for a walk-in

Reporting date
[ 12 Jan 2027                        ]

Reporting time
[ 09:30 IST                          ]

[ Jump to next issue ]

───────────────────────────────────────
[ Previous ] [ Save draft ] [ Next → ]
```

Requirements:

- Source information remains accessible while correcting fields.
- Missing fields are identified in text.
- The user can jump directly between issues.
- Sticky actions respect safe-area insets.
- Validation never relies only on color.
- The on-screen keyboard must not obscure the current field.

### 5.5 Desktop applicant review

```text
Applicants / Customer Support Associate       Organization A

Received 12   Reviewing 5   Interview 2   Closed 3

Applicant list        Evidence                    Decision
────────────────────────────────────────────────────────────
Applicant 014         Requirement                 Reviewing
Received today        Spoken Hindi
                      Evidence                    Next action
Applicant 015         Language declaration       [ Shortlist ]
Reviewing             Needs confirmation         [ Interview ]

Applicant 016         Spreadsheet use             Internal note
Shortlisted           Course project             [          ]
                      View evidence               [          ]

                      Suggested question          Candidate update
                      Describe how you handled   [          ]
                      an incorrect record.
                                                  [ Save update ]
```

The first review minimizes identifying information.

The evidence panel contains only information the candidate authorized for that application. Internal notes remain separate from candidate-visible communication.

### 5.6 Shared UI states

All significant workflows require explicit handling for:

| State | Example interface copy |
|---|---|
| Loading | “Checking whether this opening is still available…” |
| Empty | “No applications yet. Share the approved job link to begin.” |
| Partial success | “14 jobs published. Two need another review.” |
| Offline | “You’re offline. Your draft is still available. Reconnect to publish.” |
| Stale revision | “This job changed while you were editing it. Review the changes.” |
| Permission revoked | “Your access to this organization has changed.” |
| Closed during application | “This opening closed before submission. Your answers are still available.” |
| Provider unavailable | “This optional suggestion is unavailable. Continue with the standard review.” |
| Retry | “Your previous request may have completed. Checking its result before retrying.” |

---

### 5.7 Design workflow and visual review

Apply both skills when planning, building, reviewing or fixing any user-facing screen or component. This includes parallel work, empty states, error recovery and later releases. Use additional specialist skills when a particular task warrants them.

- **UI/UX Pro Max** (`ui-ux-pro-max`) guides interaction, accessibility, responsive layouts, form behavior and consistency. Check its design system guidance for new surfaces and use focused UX and Svelte guidance for individual problems. For example, after a failed batch submission, focus a summary linking to invalid fields and keep each error beside its field.
- **Gemini Frontend Design** (`gemini-frontend-design`) guides composition, typography, imagery, motion, copy and visual critique of the rendered result. This is a local design skill. Section 16 still governs hosted inference and private data.
- **Shared decisions.** The product brief, accessibility requirements and agreed visual direction take precedence over generic recommendations. Use the same semantic tokens, interaction states and SVG icon family across workspaces. Record intentional exceptions with the reason. Revisit the shared component first when a defect affects several screens.

#### Review points during development

| When | Evidence to review |
|---|---|
| Day 1 · C02–C04 | Explore two compositions using the same synthetic walk-in notice. Compare how quickly a reader finds the role, location, time and application route. Select the stronger approach and record the rationale before repeating it across screens. On the homepage, show search and the first opportunity in the opening view at 390 × 844 and desktop size. |
| Day 2 · C05–C07 | Review a crowded batch, an incomplete row, a corrected reporting time and a closure. Check that the user can identify the affected role, fix it and confirm the final share count without relying on color. |
| Day 3 · C08–C11, B03 when included | Check that the candidate can find the next action and the recruiter can compare evidence. Verify the distinction between an internal note and a candidate update. Inspect the resume in print preview when available. |
| Day 4 and final QA · C12–C14 | Review all three journeys together. Compare opening and scrolled desktop views with 390 × 844 mobile captures. Fix issues and capture the same states again before release. |
| Pilot, production and maintenance | Repeat the review for changed screens and every consumer of a changed shared component. Use synthetic fixtures for visual regression checks. Explain intentional differences before updating baselines. |

#### Definition of done for interface work

Inspect rendered pages with fonts loaded, including the lower half of long pages. Check the widths in section 18, both themes, system preference changes, keyboard focus, zoom, reduced motion, long names, Indian scripts and ₹ amounts. Test loading, empty, partial, stale, offline and denied states where applicable. Sticky actions must leave the active field and error text visible.

For each changed journey, record the screen, state, viewport, theme, finding and retest result alongside synthetic screenshots. Check whether a reader can explain what changed and what to do next. Resolve clipping, misleading emphasis, inaccessible controls and unintended visual regressions before release. Record unavailable device checks as unverified.

---

## 6. System architecture

### 6.1 Recommended architecture

Use one independently developed application with separate business modules, a single relational database and explicit boundaries between public, authenticated and privileged operations.

```mermaid
flowchart TD
    A[Browser and installed PWA]

    A --> B[Public SvelteKit pages]
    A --> C[Authenticated server actions]
    A --> D[Local document processing]

    B --> E[Public job read models]
    C --> F[Identity and authorization]
    F --> G[Business modules]

    G --> H[PostgreSQL transactions and RLS]
    G --> I[Protected document access]

    H --> E
    H --> J[Transactional outbox]
    J --> K[Scheduled processing]
    K --> L[In-app notifications and rechecks]

    M[Approved public editorial content] --> N[Optional AI boundary]
    N --> O[Human review]
    O --> G
```

#### Why this architecture fits

- You already know SvelteKit, TypeScript and SQL.
- PostgreSQL handles relationships and transactional hiring operations well.
- Supabase reduces the amount of infrastructure one developer must operate.
- A shared validation and domain layer supports consistent behavior across screens.
- The product can evolve without an early commitment to microservices.
- Search and matching can begin with transparent relational queries.

MongoDB, a separate application server, Redis, a dedicated search service, vectors and distributed queues would introduce operational work without solving an immediate requirement.

Reconsider those components only when measured scale or product needs justify them.

### 6.2 Proposed repository layout

This is a planning specification. No directories have been created.

```text
hireaible/
├── src/
│   ├── routes/
│   │   ├── (public)/
│   │   ├── (auth)/
│   │   ├── (candidate)/
│   │   ├── (employer)/
│   │   ├── (curator)/
│   │   ├── (admin)/
│   │   └── (demo)/
│   ├── lib/
│   │   ├── components/
│   │   ├── design/
│   │   ├── domain/
│   │   │   ├── identity/
│   │   │   ├── organizations/
│   │   │   ├── jobs/
│   │   │   ├── ingestion/
│   │   │   ├── distribution/
│   │   │   ├── candidates/
│   │   │   ├── resumes/
│   │   │   ├── applications/
│   │   │   ├── guidance/
│   │   │   ├── interviews/
│   │   │   └── moderation/
│   │   ├── server/
│   │   │   ├── auth/
│   │   │   ├── repositories/
│   │   │   ├── authorization/
│   │   │   ├── integrations/
│   │   │   ├── operations/
│   │   │   └── ai/
│   │   ├── browser/
│   │   │   ├── documents/
│   │   │   └── drafts/
│   │   └── demo/
│   ├── service-worker/
│   └── hooks.server.ts
├── supabase/
│   ├── migrations/
│   ├── tests/
│   └── seed/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── fixtures/
│   └── accessibility/
├── static/
├── docs/
│   ├── decisions/
│   ├── operations/
│   └── competition/
└── vite.config.ts
```

Use the current Kit 3 conventions for aliases and environment imports.

#### Dependency rules

- Domain logic must be independently testable.
- UI components cannot directly perform privileged database operations.
- Server repositories own persistence.
- Browser document processing cannot import server credentials.
- AI integrations cannot import candidate repositories.
- Public page rendering uses explicit public projections.
- Demonstration code cannot be enabled in a production build.

### 6.3 Environment configuration

Names only, without values.

| Environment variable | Purpose |
|---|---|
| `PUBLIC_APP_ORIGIN` | Canonical deployment origin |
| `PUBLIC_APP_ENV` | Demonstration, staging or production indicator |
| `PUBLIC_SUPABASE_URL` | Supabase project URL |
| `PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public client identifier, used with RLS |
| `SUPABASE_SECRET_KEY` | Restricted backend operations only |
| `DATABASE_URL` | Controlled migrations or authorized database tasks |
| `SESSION_SECRET` | Server-managed session material where required |
| `INVITE_SIGNING_SECRET` | Invitation integrity where required |
| `INTERNAL_JOB_SECRET` | Restricted maintenance endpoints if needed |
| `INDEXING_ENABLED` | Production indexing control |
| `DEMO_ENABLED` | Build-time demonstration selection |
| `AI_ENABLED` | Server-side inference gate |
| `CLOUDFLARE_ACCOUNT_ID` | Optional editorial provider configuration |
| `CLOUDFLARE_API_TOKEN` | Optional server-only provider authorization |
| `AI_DAILY_NEURON_CAP` | Internal usage ceiling |
| `APP_RELEASE_VERSION` | Deployment and troubleshooting identity |

Google client credentials belong in the independently configured authentication provider settings.

No Gemini credentials belong in the application.

Supabase now documents publishable and secret keys alongside its legacy keys. Secret keys bypass RLS and therefore require carefully constrained backend use. See [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys).

---

## 7. Competition sandbox architecture

The competition sandbox becomes a permanent, separately deployed product preview. A reviewer can open a résumé link, make a hiring decision in a fictional workspace and see its effect without signing up or entering personal details.

### 7.1 Use an isolated synthetic application mode

The competition deployment should contain:

- A predefined fictional job catalog.
- Synthetic profiles, employers, memberships and applications.
- A versioned fixture dataset.
- Session-specific changes stored only for the current demonstration.
- A clearly visible reset action.
- Three independent demonstration entry points.

```text
Try as candidate
Try as recruiter
Try as curator
```

A visitor can explore each journey without Google OAuth, email, payment or a preconfigured account.

#### Recommended implementation

Use a browser-based demonstration repository backed by in-memory state and bounded `sessionStorage` changes.

Use the same pure domain rules, validation schemas and user-facing components intended for the live application.

A synthetic submission should genuinely create an application record in that demonstration session. A recruiter action should genuinely change its status and produce the corresponding synthetic candidate event.

The demonstration should never claim that a real application was sent or that a real employer received information.

#### Isolation rules

| Boundary | Enforcement |
|---|---|
| Real accounts | Absent from demonstration deployment |
| Real organization access | Absent |
| Production database | No connection or credentials |
| Platform administrator | No demonstration route or shortcut |
| Personal uploads | Disabled in public demo. Provide supplied synthetic documents |
| Outbound communications | Disabled |
| External apply | Clearly labeled fictional destination or application walkthrough |
| Session persistence | Current tab only, bounded and resettable |
| Shared links | Stable public synthetic fixture pages with a clear demo label |
| Indexing | `noindex` across the deployment |
| Analytics | Anonymous operational counts only, preferably disabled initially |

A copied demonstration link must never contain the session's private state. A browser opening that link independently sees the public synthetic example.

A separate local database integration suite will establish the production transaction and policy design. The competition walkthrough does not represent proof that live authentication or multi-tenant isolation has already passed production testing.

#### Why this is preferable

Supabase's [production checklist](https://supabase.com/docs/guides/deployment/going-into-prod) confirms that free projects may pause after low activity over seven days.

Keeping the judge experience independent of database availability removes a substantial competition risk and preserves the full ₹0 objective.

### 7.2 Public demo and guided tour

**Research and design choice.** [Linear](https://linear.app/docs/start-guide) invites visitors to explore a demo workspace before signup. [WordPress Playground](https://playground.wordpress.net/) runs an interactive environment in the browser without a login. [Navattic](https://docs.navattic.com/help/glossary) documents shareable demos, flows and checklists. Combine a populated workspace with optional chapters. Reuse hireaible's interface and local rules to keep the preview current without a paid tour service. Keep the recording in section 27 as a fallback for visitors who prefer to watch.

#### Where visitors land

Use a stable HTTPS demo origin for the résumé, project README and challenge submission. Print the link only after testing it while signed out. Keep it working through the original-host transition. On the live site, “Try the demo” links out to that origin. A live-site shortcut at `/demo` may redirect there without forwarding any query, account data or return token. Never enable demo privileges in the live application.

| Demo path | First screen, ready without setup | First useful action |
|---|---|---|
| `/demo` | A fictional applicant's completed résumé beside an open role and one unresolved requirement | Try adding project evidence and see which requirements change |
| `/demo/candidate` | Filled profile, selectable résumé versions, saved openings and application history | Compare two versions or submit the prepared internal application |
| `/demo/recruiter` | Verified fictional company, published job and populated applicant inbox | Inspect evidence and invite an applicant to interview |
| `/demo/curator` | The 25-row batch with source excerpts, review decisions and a correction | Publish the 16 valid roles, check the closure and prepare 15 links |
| `/demo/tour` | The first task in the two-minute story from section 27 | Follow the story, jump to any chapter or leave the guide and keep exploring |

The résumé points to `/demo`. The submission can link straight to `/demo/tour`. Use a dedicated public preview image and title such as “Explore hireaible with sample jobs and résumés”. Every demo page remains noindex and excludes JobPosting markup. Keep the initial HTML useful with a short walkthrough and a link to the captioned recording if scripting fails.

**Connected story.** The curator prepares a community roundup. Next, open a separate, authorized internal vacancy at a fictional employer. Submit the prefilled application, switch to its recruiter, move the application through Reviewing to Interview, propose a sample time and return to the candidate's revised next action. Never imply the curator can collect applications for an external listing. A direct chapter link supplies missing prerequisites from a prepared checkpoint. Switching roles within a session preserves the visitor's work and avoids inserting duplicate applications.

**Explore every feature.** Provide an “Explore features” index grouped by task. Give each shipped feature a stable, allowlisted link, starting state, suggested action, expected result and coverage test. Link directly to moments such as comparing a résumé, correcting a reporting time or reviewing a withdrawal. No prerequisite chapter is compulsory. Keep unreleased functionality out of the index. For restricted platform operations, show sanitized before-and-after examples with no administration controls.

#### Presentation and interaction

Keep the product visible immediately. A slim strip beneath the lowercase masthead reads “Demo · Fictional data · Nothing is sent”. Put the current role and a compact role selector beside it. Give the visitor one contextual next action, with “Explore features”, “Restart” and “Exit demo” readily available. Confirm restart when it would discard changes. After the tour, offer continued exploration, a shareable chapter link and an optional link to the live product once it exists. Never transfer sample data into real accounts.

Use the editorial type, teal controls and aligned dates from section 5. Present chapters as a quiet list next to the desktop workspace and a collapsible guide on phones. Avoid a promotional splash screen, compulsory modal sequence, autoplay and floating hints that cover controls. Support Back, Skip and Resume, preserve keyboard focus, announce meaningful changes and respect reduced motion. A skipped task never appears completed. Review the guide open and collapsed at 390 × 844 and desktop sizes under T37.

### 7.3 Demo data, cost and safety

| Behavior | How the preview works |
|---|---|
| Search, filters, matching, résumé layout, batch validation, receipts, status changes and message formatting | Run actual local logic on fictional records. Different supported choices must produce coherent outcomes. Keep simulations separate from saved evidence. |
| Imports, OCR, external checks, optional AI and other provider-dependent results | Offer built-in examples only. Pair each permitted input with a versioned output marked “Sample result”. Include failure and retry cases. Never imply live verification or send a file. |
| Email, WhatsApp, external applications, calendar invitations and account changes | Show the draft or resulting sample state with a clear explanation. Allow copying labeled sample text and safe demo links. Never send, publish publicly, or request credentials. |

Use a labeled scenario clock so the January fixture remains usable years later. Store only bounded fictional changes and guide position under a versioned session key. Discard incompatible or corrupt state safely. If storage is blocked, continue in memory and explain that refresh resets progress. Open independent demo links without an opener because [sessionStorage can initially copy the opener's state](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage). Share only canonical chapter links. A new visitor always receives the prepared example.

Ship static HTML, scripts, fonts and lazy-loaded fixtures from the demo origin. Exclude live API clients, secrets, OAuth, database connections, analytics beacons and paid tour SDKs. Restrict browser connections and form submissions to the minimum needed for these assets. No production fallback on missing fixtures. The target is zero runtime business API calls and zero inference spend. Hosting requests and bandwidth still count against free limits.

#### Delivery and maintenance

- **Day 1, C02–C03.** Establish direct entry, prefilled roles, the demo strip, isolated state and reset. The first useful screen must work without a registration or role-selection gate.
- **Days 2–3, C04–C11 and included enhancements.** Add the matching feature example and chapter link with each workflow. Reuse the fixture and recording sequence from sections 12 and 27.
- **Day 4 and QA, C12–C14.** Verify links from a clean browser, review all three roles and capture the fallback recording. Target a meaningful interaction within 15 seconds of opening and a rehearsed guided path within two minutes. These are acceptance targets, not measured results.
- **Budget.** Include direct entry, linked chapters, populated fixtures and isolation in the existing core tickets. Estimate 4–6 additional hours for enhanced progress tracking, resume and recording presentation. If needed, keep simple chapter navigation and put the extra polish into the first post-contest update. Preserve the final 15 hours of QA and submission work.
- **Every later release.** Add coverage for newly shipped features, check that the same local actions still match current domain behavior, and test old résumé and chapter URLs. Redirect renamed chapters to equivalent examples. Keep the last working demo artifact available for rollback. Check the public link monthly and before each résumé or campaign update.

---

## 8. Database design

### 8.1 Principal entity groups

| Domain | Principal tables | Ownership and responsibility |
|---|---|---|
| Identity | `profiles`, `platform_roles`, `account_preferences` | Individual account |
| Organizations | `organizations`, `organization_memberships`, `organization_verifications`, `invitations` | Verified workspace |
| Sources | `sources`, `source_checks`, `source_documents` | Curator-controlled |
| Intake | `import_batches`, `import_rows`, `field_provenance`, `reconciliation_matches` | Restricted editorial workspace |
| Opportunities | `jobs`, `job_revisions`, `job_cycles`, `job_locations`, `job_requirements` | Platform or authorized employer |
| Hiring events | `events`, `event_sessions`, `event_jobs` | Event owner and reviewed source |
| Distribution | `share_sets`, `share_set_versions`, `share_items`, `roundups` | Curator and public collection projection |
| Career profiles | `candidate_profiles`, `education`, `experience`, `projects`, `credentials`, `candidate_skills` | Candidate |
| Taxonomy | `occupations`, `skills`, `skill_aliases`, `occupation_skills`, `skill_prerequisites` | Reviewed platform content |
| Resumes | `resumes`, `resume_versions` | Candidate |
| Job-specific forms | `application_forms`, `form_versions`, `form_questions` | Authorized employer |
| Applications | `applications`, `application_snapshots`, `application_events` | Candidate and authorized receiving organization |
| Hiring review | `review_assignments`, `internal_notes`, `interviews`, `scorecards` | Authorized hiring team |
| External tracking | `external_applications`, `application_reminders` | Candidate only |
| Career guidance | `career_goals`, `action_plans`, `action_items`, `learning_resources` | Candidate and approved public content |
| Trust | `reports`, `moderation_cases`, `listing_claims`, `corrections` | Moderation team |
| Operations | `outbox_events`, `notifications`, `audit_events`, `idempotency_records`, `feature_flags` | Controlled service operations |
| Privacy | `consent_records`, `privacy_requests`, `retention_holds`, `deletion_jobs` | Restricted privacy operations |
| Optional AI | `approved_ai_inputs`, `ai_artifact_versions`, `ai_usage` | Editorial operations |

### 8.2 Core relationships

```mermaid
erDiagram
    ACCOUNT ||--o| CANDIDATE_PROFILE : owns
    ACCOUNT ||--o{ MEMBERSHIP : holds
    ORGANIZATION ||--o{ MEMBERSHIP : includes
    ORGANIZATION o|--o{ JOB : publishes
    SOURCE ||--o{ JOB_SOURCE : supports
    JOB ||--o{ JOB_SOURCE : references
    JOB ||--|{ JOB_REVISION : versions
    JOB ||--o{ JOB_CYCLE : accepts
    JOB_CYCLE ||--o{ APPLICATION : receives
    CANDIDATE_PROFILE ||--o{ APPLICATION : submits
    APPLICATION ||--|{ APPLICATION_SNAPSHOT : preserves
    APPLICATION ||--|{ APPLICATION_EVENT : records
    CANDIDATE_PROFILE ||--o{ RESUME : owns
    RESUME ||--|{ RESUME_VERSION : versions
    SHARE_SET ||--|{ SHARE_ITEM : contains
    JOB ||--o{ SHARE_ITEM : appears
```

A curated listing can exist without a workspace belonging to the named employer.

That distinction prevents an employer name from accidentally granting access to data.

### 8.3 Core invariants

1. Every opportunity has an immutable canonical ID.
2. A slug is descriptive and may change.
3. Every published revision records who approved it and when.
4. A job may have several source references.
5. An uncertain duplicate requires human reconciliation.
6. An application belongs to one job cycle.
7. An applicant may submit only once to that cycle.
8. A submitted resume is represented by an explicit snapshot.
9. Editing a candidate profile cannot change a previous submission.
10. Organization membership is checked against current database state.
11. Internal notes cannot appear in candidate-visible application projections.
12. Expiration is enforced independently of scheduled maintenance.
13. A closed job remains historically identifiable.
14. Every sensitive state transition creates an audit event.
15. Restricted deletion follows the applicable retention policy.

### 8.4 Essential indexes and constraints

| Requirement | Database mechanism |
|---|---|
| Canonical public retrieval | Primary key and unique public identifier |
| Duplicate application prevention | Unique `(candidate_id, job_cycle_id)` |
| Membership uniqueness | Unique `(organization_id, user_id)` |
| Reliable source identity | Scoped unique `(source_id, external_reference)` where trustworthy |
| Import replay protection | Unique `(batch_id, row_key, operation_version)` |
| Outbox deduplication | Unique event delivery key |
| Exact employer requisition match | Scoped unique constraint when requisitions are authoritative |
| Search text | GIN full-text index |
| Similar job titles and aliases | `pg_trgm` index |
| Active discovery | Indexed status, deadline and recheck fields |
| Employer inbox | Organization, vacancy, status and creation time |
| Candidate history | Candidate and recent activity |
| Maintenance | Due-date and outstanding-work indexes |

Do not create an index predicate that assumes the current time is immutable. Index the underlying timestamps and filter them using the current transaction's time.

PostgreSQL's [`pg_trgm` extension](https://www.postgresql.org/docs/current/pgtrgm.html) supports indexed similarity matching and should be evaluated before introducing semantic search infrastructure.

---

## 9. Identity and authorization

### 9.1 Identity model

One person has one primary identity.

That person may simultaneously be:

- A candidate.
- A recruiter at Organization A.
- An assigned hiring manager at Organization B.
- A platform curator.

The active workspace determines the current UI context. It never establishes permission by itself.

### 9.2 Permission matrix

**C** means own or assigned records, **O** means authorized organization scope, **P** means platform scope, and **E** means exceptional audited access.

| Capability | Guest | Candidate | Owner | Org admin | Recruiter | Hiring manager | Interviewer | Curator | Moderator | Platform admin |
|---|---|---|---|---|---|---|---|---|---|---|
| Read public jobs | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Maintain personal profile | — | C | — | — | — | — | — | — | — | — |
| Submit or withdraw | — | C | — | — | — | — | — | — | — | — |
| Manage organization | — | — | O | O | — | — | — | — | — | E |
| Transfer ownership | — | — | O | — | — | — | — | — | — | E |
| Manage authorized jobs | — | — | O | O | O | C | — | — | — | E |
| Review applications | — | C | O | O | O | C | C | — | — | E |
| Change hiring status | — | Withdraw | O | O | O | C | — | — | — | E |
| Submit interview feedback | — | — | O | O | O | C | C | — | — | — |
| Publish curated jobs | — | — | — | — | — | — | — | P | — | P |
| Moderate listings | — | — | — | — | — | — | — | C | P | P |
| Verify or suspend organizations | — | — | — | — | — | — | — | — | P | P |
| Grant platform permissions | — | — | — | — | — | — | — | — | — | Restricted |
| Read private support content | — | — | — | — | — | — | — | — | E | E |

A person can switch between their candidate and employer contexts. Each request uses only the permissions for its purpose, active organization and assignment. Candidate review access means reading their own submission and public timeline. Interviewers see only assigned evidence. Keep internal notes, private plans, simulations and unrelated applications out of every other projection.

**Conflict of interest rule.** A team member who applies to their own organization cannot review, assign, score or decide their own application, even through bulk actions or exports. Route it to another authorized reviewer. If none exists, pause the decision and explain the need for a separate reviewer. Exceptional support access never confers hiring authority. Require the incoming owner to accept a transfer before removing the last active owner.

#### Initial pilot role subset

Implement:

- Candidate.
- Organization owner.
- Recruiter.
- Curator.
- Platform administrator.

Enforce narrower internal permissions even when one operator initially holds multiple roles.

Add separate moderator, organization administrator, hiring manager and interviewer workflows as employer activity grows.

### 9.3 Authentication lifecycle

1. Visitor opens a public link.
2. A private action requests sign-in.
3. Show the age and purpose notice.
4. Preserve the internal destination safely.
5. Start Google OAuth with PKCE.
6. Complete the allowlisted callback.
7. Validate the identity on the server.
8. Verify current account eligibility and database permissions.
9. Return to the intended permitted screen.
10. Require MFA for sensitive administrative actions.

Handle sign-in refusal, expired callbacks, account recovery, session renewal, provider unavailability, role changes and logout.

When authentication fails inside a WhatsApp browser, display the public content and offer an external-browser handoff. Preserve the intended local route without exposing authorization credentials.

Google's [OAuth policies](https://developers.google.com/identity/protocols/oauth2/policies) establish secure-browser and production homepage requirements. Verify that the chosen deployment domain can satisfy Google's ownership and verification requirements before depending on free OAuth hosting for a public pilot.

### 9.4 Supabase authentication decisions

- Use the current SSR integration.
- Treat browser session state as untrusted.
- Use verified claims for ordinary authenticated reads.
- Use fresh user validation and current membership checks for sensitive operations.
- Check session existence where immediate sign-out detection matters.
- Apply `Secure`, appropriate `SameSite` and narrowly scoped cookie settings.
- Avoid caching responses containing refreshed authentication cookies.
- Require `aal2` for protected administrative operations.
- Do not build custom password recovery for the first pilot.

Supabase documents that a cryptographically valid token can survive server-side session revocation until expiry. Sensitive operations need additional checks. See [SSR authentication guidance](https://supabase.com/docs/guides/auth/server-side/advanced-guide) and [session management](https://supabase.com/docs/guides/auth/sessions).

The standard browser-assisted integration also needs access to its refresh flow. Do not assume that forcing every Supabase cookie to be `HttpOnly` will work with the selected integration.

### 9.5 Invitations and membership revocation

An organization invitation contains:

- A random, single-use token.
- A stored token digest.
- Organization and intended role.
- Intended verified identity or email.
- Sender identity.
- Expiration and revocation state.

Use a 48-hour initial validity proposal. Allow an authorized member to copy the invitation and deliver it manually.

Require authentication before acceptance. Match the verified user to the intended invitation. Prevent duplicate membership creation.

A removed member immediately loses permission to read new data, submit updates, download documents and access organization-scoped operations.

A stale JWT cannot restore those permissions.

Supabase's default SMTP service currently restricts delivery to authorized project addresses and has a documented limit of two messages per hour. Arbitrary public invitation, reset and verification email flows remain unavailable until reliable delivery is configured. See [Supabase SMTP restrictions](https://supabase.com/docs/guides/auth/auth-smtp).

### 9.6 MFA and exceptional recovery

Require MFA for:

- Platform administration.
- Curator publication authority.
- Organization ownership transfer.
- Privileged membership changes.
- Organization suspension and verification decisions.
- Account recovery involving sensitive access.

Plan a second enrolled factor where supported, secure recovery procedures for infrastructure accounts, recorded identity checks and audited administrative recovery.

A sole administrator losing access is a production risk. Establish a designated recovery arrangement before relying on real sensitive accounts.

Do not provide an unaudited MFA bypass.

---

## 10. Database access and transaction contracts

### 10.1 RLS strategy

Enable row-level security on every exposed table, including storage metadata where applicable.

| Table group | Access policy |
|---|---|
| Public job projections | Public fields from approved and visible revisions |
| Candidate profiles | Account owner only |
| Resume drafts and versions | Account owner only |
| Employer jobs | Authorized active workspace membership |
| Applications | Candidate owner or explicitly authorized receiving organization |
| Submitted snapshots | Candidate and assigned authorized recipients |
| Internal notes | Limited employer members with a hiring purpose |
| Review assignments | Assigned participants and authorized managers |
| Imported documents | Authorized editorial users only |
| Audit and privacy records | Restricted operational roles |
| AI evaluation artifacts | Restricted editorial processing |

Use both explicit database grants and RLS. Default-deny access.

Use invoker-security views where suitable and audit every security-definer function. Restrict its execution rights, fix its search path and qualify referenced relations.

The relevant guidance is in [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [database functions](https://supabase.com/docs/guides/database/functions), [API protection](https://supabase.com/docs/guides/api/securing-your-api) and [Storage access controls](https://supabase.com/docs/guides/storage/security/access-control).

### 10.2 Privileged operations

User transactions should normally run through user-scoped sessions.

Privileged operations are limited to:

- Approved administrative account maintenance.
- Retention and deletion processing.
- Scheduled rechecks and event delivery.
- Restricted moderation and recovery.
- Controlled backup and migration tasks.

For every operation using credentials that bypass RLS, explicitly verify the target, purpose and permissible state. Restrict the backend interface so it cannot become a generic database proxy.

### 10.3 Proposed action and RPC contracts

These are interface designs for later implementation.

| Operation | Request shape | Successful result |
|---|---|---|
| Create import | `sourceRefs, format, normalizedRows, requestId` | `batchId, rowCounts, validationSummary` |
| Reconcile row | `rowId, expectedRevision, resolution, targetJobId?` | `rowRevision, status, warnings` |
| Publish selected | `batchId, selectedRowIds, expectedVersions, requestId` | `published, updated, skipped, failed, links` |
| Prepare share | `orderedJobIds, edition, format, expectedVersions` | `shareVersion, text, liveCount, differences` |
| Create job | `organizationId, draft, expectedRevision` | `jobId, revision, validation` |
| Submit application | `jobCycleId, jobRevision, formVersion, profileVersion, sharedFieldIds, resumeVersion, answers, consentVersion, requestId` | `applicationId, receiptId, submittedAt` |
| Change status | `applicationId, expectedVersion, newStatus, reason, nextStep, requestId` | `version, eventId, notificationState` |
| Withdraw | `applicationId, expectedVersion, requestId` | `withdrawalEventId, effectiveAt` |
| Simulate evidence | `jobIds, hypotheticalEvidence, preferences` | `coveredRequirements, outstandingRequirements, exclusions` |
| Report listing | `jobId, category, explanation` | `reportReference, reviewState` |

Standardize failure codes such as:

- `VALIDATION_FAILED`
- `UNAUTHENTICATED`
- `ACCESS_REVOKED`
- `REVISION_CONFLICT`
- `JOB_CLOSED`
- `JOB_STALE`
- `FORM_CHANGED`
- `ALREADY_SUBMITTED`
- `RATE_LIMITED`
- `REVIEW_REQUIRED`

Return actionable messages without exposing another tenant's record existence.

### 10.4 Application submission transaction

1. Authenticate the candidate and verify access to their own records. Resolve a request key scoped to actor and operation before applying current vacancy checks.
2. For a completed identical request, return the original receipt and current status, even after closure or withdrawal. Reject reuse with a changed payload. Serialize concurrent retries and recheck after waiting.
3. For a new request, lock the relevant organization and job cycle in a consistent order shared with suspension and closure. Check availability against server time after acquiring locks.
4. Validate the reviewed job, question, consent, profile and resume versions. Resolve ownership and allowed fields on the server. If something changed, show a diff, retain compatible answers by stable question ID and require renewed confirmation. Exclude removed or hidden answers.
5. Commit the application, frozen disclosure, received event, audit entry, outbox entry and request result together. On connection loss, show “Checking submission” and reconcile by request key before offering another attempt.

Apply the same replay rule to publication and status changes after rechecking current authority. A replay returns the prior outcome with zero new writes. Deduplicate notifications by event, recipient and channel. Exclude internal notes and restricted reasons from candidate messages.

The database uniqueness constraint is the final duplicate-prevention mechanism.

If two taps arrive simultaneously, the user must receive the existing receipt or one clearly reconciled result.

If the job closes during submission, serialize the submission and closure through the same relevant record. The winning transaction determines whether the application was accepted.

### 10.5 Background work

| Task | Proposed frequency | Failure behavior |
|---|---|---|
| Outbox processing | Every 5 minutes | Retry with increasing delay and deduplication |
| Deadline cleanup | Every 15 minutes | Read-time enforcement remains authoritative |
| Source rechecks | Daily | Mark overdue items for editorial review |
| Reminder generation | Hourly or daily | Retry once and avoid repeated notifications |
| Import cleanup | Daily | Restricted deletion with an audit count |
| Retention processing | Daily | Respect legal holds and retry incomplete work |
| Quota checks | Daily, with current counters on consumption | Stop optional processing |
| Backup verification | Daily | Escalate missing or incomplete backups |

Use [Supabase Cron](https://supabase.com/docs/guides/cron) when available. Keep scheduling workloads bounded and prune execution history.

Never rely on a scheduled task to decide whether someone can submit to an expired opening.

---

## 11. Curator publishing desk

This should receive the first substantial development effort.

### 11.1 Daily workspace

The curator opens a working screen containing:

- Sources due for review.
- New and changed opportunities.
- Unfinished batches.
- Rows requiring evidence.
- Likely duplicates.
- Approved opportunities awaiting publication.
- Expiring and overdue listings.
- Published opportunities awaiting distribution.
- Recently reported closures or corrections.

Avoid unrelated dashboard statistics.

Each queue should lead directly to a useful action.

### 11.2 Source registry

Maintain the following information per source:

- Public source name and URL.
- Source type and format.
- Category and geography.
- Authorized owner.
- Trust basis.
- Publication and reuse rights.
- Contact permission.
- Last review and next review.
- Review interval.
- Known employer identity.
- Health and active status.
- Internal notes.

#### Source ingestion policy

| Source | Initial handling | Later enhancement |
|---|---|---|
| Official careers page | Save bookmark and manually verified content | Authorized adapter |
| WhatsApp forward | Paste selected text locally | Restricted local extraction |
| LinkedIn posting | Manual permitted text or source reference | Authorized integration only |
| Poster or screenshot | Synthetic or reviewed manual input | On-device OCR |
| PDF notice | Local text extraction | Batch PDF review |
| Spreadsheet | CSV or table paste | XLSX with resource limits |
| Greenhouse | Authorized board information | Scheduled approved board adapter |
| Ashby | Authorized board information | Approved listed jobs adapter |
| Employer submission | Workspace draft | Direct verified workflow |

The [Greenhouse Job Board API](https://developers.greenhouse.io/job-board.html) and [Ashby Job Postings API](https://developers.ashbyhq.com/docs/public-job-posting-api) provide useful future integration paths.

Public API availability does not establish permission to republish. For example, Ashby explicitly exposes whether a posting is intended to be listed.

A source that cannot be retrieved must remain eligible for manual review. Do not automatically fetch arbitrary URLs submitted by users.

### 11.3 Intake workflow

```mermaid
flowchart TD
    A[Paste or import] --> B[Local format detection]
    B --> C[Normalize allowed fields]
    C --> D[Private resumable batch]
    D --> E[Validate and reconcile]
    E --> F[Ready]
    E --> G[Needs evidence]
    E --> H[Possible duplicate]
    E --> I[Proposed revision]
    E --> J[Expired or blocked]
    G --> D
    H --> D
    I --> K[Review differences]
    K --> F
    F --> L[Explicit approval]
    L --> M[Transactional publication]
    M --> N[Review distribution message]
```

#### Initial formats

1. Multiple source URLs with associated text.
2. Tabular paste from spreadsheets.
3. CSV.
4. JSON arrays.
5. Pasted job objects.
6. Explicitly permitted Extended JSON date representations.

Additional requirements:

- Downloadable template.
- Field mapping.
- Dry run.
- Error export.
- Normalized JSON export.
- Cancellation.
- Per-row retry.
- Undo for unpublished changes.

Imported material is data only. Never evaluate pasted JavaScript, database expressions or executable syntax.

### 11.4 Canonical field mapping

| Canonical group | Required behavior |
|---|---|
| Identity | Role title, displayed employer, reliable requisition reference where available |
| Provenance | Source, excerpt or page, confidence, review date and reviewer |
| Location | Structured city, locality, state and work arrangement |
| Employment | Internship, permanent, contract, apprenticeship or other verified type |
| Experience | Explicit minimum, maximum or stated fresher eligibility |
| Qualification | Required and preferred credentials |
| Skills | Canonical skill, requirement category and supporting excerpt |
| Compensation | Currency, amount or range, period, stipend/salary/CTC classification |
| Opportunity count | Verified vacancies or unknown |
| Time | Original posting date, deadline precision, timezone, event sessions |
| Application | Route, reviewed destination, reporting requirements and contact authorization |
| Description | Responsibilities, context, benefits and remaining useful narrative |
| Freshness | Last checked, recheck due, publication state and material changes |

Ignore imported IDs, author identity, platform verification flags, publication status and administrative ownership.

#### Representative input transformations

| Input | Normalized result |
|---|---|
| `Salary: ₹3.6 LPA` | INR 360,000 annually, annual classification preserved |
| `Stipend: 12k/month` | INR 12,000 per month, stipend |
| `Freshers can apply` | Explicit fresher eligibility |
| `Experience preferred` | Preference recorded, required years remain unknown |
| `{"$date":"2027-01-12T04:00:00Z"}` | Validated timestamp preserving its source representation |
| `Last date 12 January` without a year | Requires review |
| `Apply now` without an actual destination | Incomplete |
| Poster showing three job titles | Three linked rows with shared source attribution |
| `verified: true` | Ignored incoming administrative flag |
| Unknown compensation | Undisclosed, with no invented estimate |

An annual CTC should not be advertised as monthly take-home pay.

### 11.5 Description normalization

Example source:

> Example Meridian Services is hiring Accounts Assistants in Vashi. Salary ₹25,000 per month. Responsibilities include reconciling invoices, maintaining ledgers and supporting monthly reporting. Apply through the official careers page.

Visible structured fields:

- Accounts Assistant.
- Example Meridian Services.
- Vashi.
- ₹25,000 per month.
- External application.

Visible narrative:

> Reconcile invoices, maintain ledgers and assist with monthly reporting.

Keep narrative facts that cannot otherwise be represented. Preserve the original source excerpt under restricted access for review.

### 11.6 Method-specific validation

| Application method | Required confirmation |
|---|---|
| External | Reviewed destination, approved domain or explicit destination review |
| Walk-in | Venue, date, reporting details and available sessions |
| Email | Authorized recruitment email and application instructions |
| Hiring event | Event details and associated roles |
| Portal Quick Apply | Verified organization, active authorized job cycle and approved form |

Curated opportunities default to their official route. Never collect applications for an unrelated company simply because its vacancy is publicly visible.

### 11.7 Duplicate detection

Apply reconciliation in this order:

1. Trusted external source reference.
2. Verified employer and requisition.
3. Canonical application destination with meaningful application identifiers retained.
4. Role title, location, employer and date similarity.
5. Narrative similarity.
6. Human review of unresolved matches.

Strip only known nonfunctional tracking parameters. Preserve signed parameters and functional application IDs.

A common hiring event URL may represent several genuinely different jobs.

Recurring positions may represent a new hiring cycle.

#### Reconciliation decisions

| Match | Action |
|---|---|
| Exact existing vacancy | Skip or propose an update |
| Same vacancy with changed facts | Display a revision diff |
| Similar role with insufficient evidence | Request confirmation |
| Different employer or independent requisition | Retain separately |
| Previously expired role | Require explicit reopening review |
| Source temporarily disappears | Mark for recheck |
| Confirmed misleading or fraudulent content | Block publication and open moderation case |

### 11.8 Publication and recovery

Use small row-level transactions with independently recorded outcomes.

Example result:

| Outcome | Count |
|---|---:|
| Published | 14 |
| Updated | 0 |
| Skipped | 0 |
| Failed | 2 |

The failed rows remain editable. Retrying them must not republish the 14 successful rows.

An application-bearing listing cannot be silently deleted by undo. Close it, preserve the necessary historical references and display a correction where appropriate.

### 11.9 Availability and freshness

**Correction propagation.** Store shared venue facts separately from role-specific reporting times. For a change to a common field, list every dependent role before approval. For an individual exception, update only the affected role. Invalidate public detail, search, roundup and preview caches on material changes. Keep earlier share versions as restricted records. Show a dated correction on old public links, without exposing the source chat.

Notify affected applicants and opted-in followers once in-app when those features exist. Anonymous readers see corrections when reopening the link. Already copied messages cannot be recalled. Recheck availability before copying, handing off or submitting. Require renewed review for changed or missing links. If availability cannot be confirmed, keep the draft and withhold the live action until rechecked.

A job is active only if all applicable conditions hold:

- Approved and published.
- Current job cycle open.
- Organization authorized where required.
- Deadline not passed.
- Recheck not overdue.
- No active suspension, takedown or fraud block.
- Application method remains available.

For an undated curated listing, use a proposed default recheck interval of seven days, adjustable by source.

A date-only deadline remains a date in its source timezone. If no exact time is supplied, display the date without claiming a precise closing hour. The application policy may conservatively end availability at the next local day boundary after review of the source's meaning.

For walk-ins, store the event date and session reporting times separately.

---

## 12. WhatsApp distribution specification

The default distribution action is:

**Publish selected → Review WhatsApp message**

The curator may also begin with previously published live jobs.

### 12.1 Required behavior

- Stable chosen ordering.
- Canonical job deduplication.
- One clean absolute job link per role in the all-links format.
- One public collection link in compact mode.
- No default emojis.
- No automatic footer.
- No private invitation links or contact details by default.
- Editable heading and introductory text.
- Count, character meter and visible validation.
- Copy all, plain-text export and supported system sharing.
- Explicit WhatsApp handoff.
- No delivery claims.

If a message exceeds tested client handling limits, preserve Copy all and offer numbered parts split between complete job entries.

Never silently truncate.

### 12.2 Required acceptance fixture

Use a fixed synthetic date of 8 January 2027 for reproducibility.

| Input category | Rows |
|---|---:|
| Valid new roles | 16 |
| Duplicates | 3 |
| Expired | 2 |
| Incomplete | 2 |
| Proposed revisions | 2 |
| **Total** | **25** |

The source material includes a three-role walk-in notice, CSV rows, pasted text, JSON and date wrappers.

Expected results:

1. Review produces exactly the specified categories.
2. Select only the 16 valid new roles.
3. Publish creates exactly 16 canonical jobs.
4. Replay creates zero additional jobs.
5. One newly published job closes before sharing.
6. The distribution preview identifies that closure.
7. Confirm removal of the closed job.
8. The complete message contains exactly 15 unique active links.
9. A later source correction updates one walk-in session.
10. Two other roles in the same notice retain their revisions and reporting times.
11. Every original canonical job URL remains valid.

### 12.3 Sample all-links WhatsApp message

All companies and opportunities below are fictional. The reserved example domain prevents confusion with real vacancies.

```text
*15 openings in Navi Mumbai — 8 January*

1. Warehouse Associate — Harbour Example Logistics
Vashi · Walk-in 12 January
https://hireaible.example/jobs/warehouse-associate-j01

2. Inventory Assistant — Harbour Example Logistics
Vashi · Walk-in 12 January
https://hireaible.example/jobs/inventory-assistant-j02

3. Dispatch Coordinator — Harbour Example Logistics
Vashi · Walk-in 12 January
https://hireaible.example/jobs/dispatch-coordinator-j03

4. Accounts Assistant — Meridian Example Services
Nerul
https://hireaible.example/jobs/accounts-assistant-j04

5. Customer Support Associate — Coral Example Desk
Ghansoli
https://hireaible.example/jobs/customer-support-j05

6. Junior Java Developer — Banyan Example Systems
Airoli
https://hireaible.example/jobs/java-developer-j06

7. Front Desk Executive — Lakeview Example Centre
Seawoods
https://hireaible.example/jobs/front-desk-j07

8. HR Intern — Indigo Example Works
Vashi
https://hireaible.example/jobs/hr-intern-j08

9. Sales Coordinator — Summit Example Traders
Belapur
https://hireaible.example/jobs/sales-coordinator-j09

10. Data Entry Assistant — Meadow Example Records
Kopar Khairane
https://hireaible.example/jobs/data-entry-j10

11. Graphic Design Intern — Paperkite Example Studio
Nerul
https://hireaible.example/jobs/design-intern-j11

12. Retail Associate — Pine Example Stores
Kharghar
https://hireaible.example/jobs/retail-associate-j12

13. Billing Executive — Crescent Example Services
Panvel
https://hireaible.example/jobs/billing-executive-j13

14. IT Support Trainee — Willow Example Networks
Airoli
https://hireaible.example/jobs/it-support-j14

15. Operations Intern — Anchor Example Services
Belapur
https://hireaible.example/jobs/operations-intern-j15
```

### 12.4 Compact roundup message

```text
*15 openings in Navi Mumbai*
Freshers, internships and experienced roles
Includes a walk-in drive on 12 January
Checked on 8 January 2027
https://hireaible.example/roundups/navi-mumbai-r01
```

The collection page contains the roles in the selected order, with current availability and alternatives.

A closed member remains identifiable where historically useful. Its application control is disabled.

### 12.5 Correction after sharing

```text
*Correction — Inventory Assistant walk-in*

Harbour Example Logistics, Vashi
12 January reporting time has changed from 9:30 AM to 11:00 AM IST.

The other two roles retain their original reporting times.

https://hireaible.example/jobs/inventory-assistant-j02
```

A material revision produces a new shared-set version and a proposed correction message.

Keep distinct events for:

- Prepared.
- Copied.
- Share interface opened.
- Marked shared by the curator.
- Corrected.

None of these should be described as delivery confirmation.

### 12.6 Browser-specific consideration

Web Share requires a user gesture. A long asynchronous validation process can consume the browser's transient activation.

Use a two-step interaction:

1. Refresh availability and show differences.
2. Present an immediately actionable Share button.

If the validated state becomes stale, return to review.

See [MDN Web Share](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share) and [WhatsApp's linking guidance](https://faq.whatsapp.com/425247423114725/).

---

## 13. Candidate workspace and Resume Studio

### 13.1 Candidate journey

```mermaid
flowchart LR
    A[Open shared job] --> B[Read verified facts]
    B --> C[Check requirements]
    C --> D[Review personal evidence]
    D --> E[Choose or improve resume]
    E --> F{Application route}
    F --> G[Employer application]
    F --> H[External destination]
    G --> I[Submission receipt]
    H --> J[Optional self-report]
    I --> K[Track and prepare]
    J --> K
    K --> L[Next useful action]
```

A visitor should be able to understand the opportunity and its application route before registering.

### 13.2 Search and discovery

Initial search should support:

- Role, company, skill and location.
- Aliases and typo tolerance.
- Fresher suitability and experience.
- Salary or stipend.
- Type and work mode.
- Qualifications.
- Application method.
- Recently checked.
- Deadline proximity.
- Walk-in date.

Use shareable, non-sensitive query parameters and reachable pagination.

A search such as “fresher accounts jobs near Vashi under 1 year” can eventually be interpreted into editable filters.

Always retain a conventional filter interface.

Keep separate counters for job postings, verified openings and hiring events. Do not infer vacancy counts.

### 13.3 Progressive profile

Collect information when it improves a chosen activity.

| Stage | Suggested information |
|---|---|
| Initial | Preferred roles, location, experience and availability |
| Resume preparation | Education, work history, projects, skills and achievements |
| Application | Required contact preferences and employer-specific questions |
| Guidance | Learning time, budget, work preferences and goals |
| Advanced | Credentials, supporting links, languages and relocation preferences |

Avoid identity documents, bank information, unrelated demographic details and unnecessary sensitive questions.

Private job comparison should accept pasted text through on-device processing. It should work without saving the job or creating an account.

### 13.4 Resume Studio

#### First template

A single-column, text-selectable A4 resume with:

- Candidate name and permitted contact details.
- Summary.
- Skills.
- Experience and internships.
- Projects.
- Education.
- Credentials.
- Optional achievements and languages.

Applicants control section selection and ordering.

#### Technical recommendation

Treat structured resume JSON as the source of truth.

Generate a preview and export on demand. Begin with controlled HTML print styling and evaluate consistent downloadable PDF generation against text extraction and pagination requirements.

Lazy-load extraction and PDF dependencies.

Use [PDF.js](https://mozilla.github.io/pdf.js/) for local text extraction from supported PDFs. Run document processing in a worker with explicit resource limits.

#### Proposed processing limits

- PDF up to 5 MB initially.
- Maximum 10 pages for personal resume extraction.
- Configurable processing timeout.
- Cancel action.
- Reject encrypted or unsupported documents with a useful explanation.
- Do not execute embedded actions or fetch document-linked resources.

Require confirmation of uncertain extracted information before saving it.

#### Resume quality dimensions

| Dimension | Example feedback |
|---|---|
| Parseability | “Your education dates were detected in an unclear order.” |
| Completeness | “This project has no description of your contribution.” |
| Writing quality | “This bullet is difficult to scan.” |
| Evidence | “You listed Excel but have not attached an example.” |
| Job alignment | “The vacancy requests reconciliation experience. Your invoice project may provide relevant evidence.” |

Do not combine these into an opaque universal ATS score.

Later introduce:

- Additional templates.
- DOCX import and export.
- Scanned document processing.
- Cover letters.
- Bilingual resumes.
- Truthful bullet rewrites with visible differences and undo.

---

## 14. Explainable matching and career guidance

This is the product's most promising long-term differentiator.

### 14.1 Evidence model

Every requirement receives an explicit state.

| State | Meaning |
|---|---|
| Confirmed | Submitted evidence supports the requirement |
| Declared | Candidate states the capability without stronger supporting material |
| Evidence missing | Relevant supporting material has not been supplied |
| Explicit conflict | A confirmed preference or fact conflicts with the requirement |
| Needs review | The requirement or its equivalence is ambiguous |
| Optional improvement | Preferred criterion that may improve preparation |

A candidate who has not mentioned a capability should never automatically be described as lacking it.

#### Evidence categories

- Self-declaration.
- Project demonstration.
- Course completion.
- Employment evidence.
- Verified assessment.
- Human-reviewed supporting material.

Maintain a small Indian occupation and skill taxonomy initially.

Start with approximately 12 role families covering technology, accounting, customer support, administration, retail, operations, design, logistics, sales, education support, manufacturing and internships.

Evaluate ESCO and O*NET later with Indian terminology validation and licensing review. The [O*NET database license](https://www.onetcenter.org/license_db.html) includes attribution requirements and exceptions.

### 14.2 Matching process

1. Select current, deduplicated jobs.
2. Respect hard location and work preferences.
3. Evaluate explicit eligibility constraints.
4. Compare required evidence.
5. Compare preferred evidence separately.
6. Identify unresolved or ambiguous information.
7. Produce actionable explanations and relevant source references.
8. Allow correction by the candidate.

Candidate-facing guidance may prioritize learning activities. Employer-facing review must never turn this into automated applicant ranking.

### 14.3 Worked software example

The candidate has Java and SQL evidence and has chosen Navi Mumbai as a hard location requirement.

| Opening | Outstanding requirements | Current | Add Spring Boot | Add Docker | Add both |
|---|---|---|---|---|---|
| Airoli Java Developer | Spring Boot | Review needed | Covered | Review needed | Covered |
| Vashi Backend Trainee | Docker | Review needed | Review needed | Covered | Covered |
| Nerul Java Engineer | Spring Boot and Docker | Review needed | Review needed | Review needed | Covered |
| Pune Backend Associate | Outside preferred location | Excluded | Excluded | Excluded | Excluded |

| Scenario | Roles with all modeled mandatory requirements covered |
|---|---:|
| Current profile | 0 of 3 |
| Add Spring Boot | 1 of 3 |
| Add Docker | 1 of 3 |
| Add both | 3 of 3 |

The result describes requirement coverage within the current sample.

It does not estimate hiring probability.

Simulated evidence is never written to the actual candidate profile.

### 14.4 Equivalent non-software example

The candidate has bookkeeping knowledge and basic spreadsheet skills.

| Role | Outstanding requirement |
|---|---|
| Accounts Assistant | TallyPrime |
| Billing Executive | GST invoice preparation |
| Junior Accountant | TallyPrime and GST invoice preparation |
| Accounts Clerk outside hard location | Excluded |

Simulating TallyPrime covers the first role's remaining modeled requirement.

Simulating both covers all three geographically eligible roles.

An appropriate practical recommendation might be:

> Create a small fictional sales and purchase ledger, record ten transactions and prepare a sample GST invoice. Save the resulting report as evidence of your workflow.

Do not prescribe a paid course unless it fits the candidate's stated budget.

### 14.5 Next-action prioritization

Candidate home shows at most three prominent actions.

Suggested priority order:

1. Time-sensitive applications and interviews.
2. Required corrections or missing application evidence.
3. Follow-up on submitted applications.
4. Practical activities useful across multiple relevant vacancies.
5. Longer-term skill development.

Each action includes:

- Reason.
- Supporting opportunity or requirement.
- Estimated effort.
- Due date when relevant.
- Expected evidence.
- Complete, dismiss, snooze and correct controls.

For learning recommendations, consider the number of distinct relevant jobs, mandatory versus preferred requirements, transferability, effort, prerequisites, location and time budget.

Show geography, sample size and collection window. Suppress market percentages below a proposed threshold of 20 relevant independent postings.

#### Before and after an interview invitation

| Situation | Recommended next action |
|---|---|
| No immediate deadline | Build a small Spring Boot project with a SQL database |
| Application deadline tomorrow | Review the resume and submit the supported application |
| Interview scheduled tomorrow | Practice explaining the existing Java and SQL project |
| Interview completed | Record questions, prepare a follow-up and update the tracker |
| Role closed | Preserve completed work and identify relevant alternatives |
| Candidate changes career goal | Rebuild future recommendations while preserving completed activities |

Provide curated role guides when insufficient live data exists.

### 14.6 Weekly plan

Example for a candidate with three hours available:

| Activity | Time |
|---|---:|
| Review two relevant openings | 30 min |
| Improve one existing resume section | 30 min |
| Complete a practical skill exercise | 75 min |
| Prepare two interview examples using STAR | 30 min |
| Review and update application follow-ups | 15 min |
| **Total** | **180 min** |

Never claim to diagnose why a company rejected an applicant.

---

## 15. Employer product and hiring workflow

### 15.1 Organization onboarding

Organization lifecycle:

```text
Registered → Pending verification → Verified
                    ↓                   ↓
                Disputed             Suspended
                    ↓                   ↓
             Manual resolution → Reinstated or closed
```

Verification routes:

- Verified organizational domain.
- Reviewed evidence of authorized representation.
- Manual SME, local business or NGO review.

Collect only evidence necessary for the verification decision and restrict access to it.

A verified organization can still submit an inappropriate vacancy. Review listing quality independently.

An organization claiming an existing curated listing receives no candidate tracking information collected before its authorization.

### 15.2 Job studio

The studio supports:

- Draft.
- Duplicate as a new draft.
- Preview.
- Review.
- Publish.
- Revise.
- Pause.
- Close.
- Expire.
- Reopen after confirmation.
- Archive.

The employer must identify mandatory, preferred and optional requirements.

An internal application form begins with:

- Short text.
- Yes/no.
- Single choice.
- Multiple choice.
- Typed validation where necessary.

Later support conditional follow-ups, date, number and URL fields.

Restrict sensitive or unrelated questions. Provide human review for suspicious forms and encourage employers to collect only missing role-specific information.

### 15.3 Application snapshot

The receiving employer obtains only the material selected for submission.

A snapshot includes:

- Candidate-authorized contact fields.
- Selected resume version content.
- Shared experience, skills and evidence.
- Job revision.
- Form version and question text.
- Submitted answers.
- Relevant consent and disclosure version.
- Submission timestamp.

A later resume change creates no automatic employer update.

The candidate can explicitly share a new version where the workflow permits it. Preserve revision history and the authorized recipient relationship.

### 15.4 Hiring state machine

Only the candidate can withdraw. For the demo, record a proposed interview time with its timezone and a next step. Distinguish a proposal from a confirmed appointment. Full scheduling and calendar integration belong to L08. A withdrawn application cannot be advanced by a stale reviewer. For a reopened vacancy, retain the cycle for a continuation and require an explicit new cycle for a fresh intake.

| Current state | Permitted next states |
|---|---|
| Received | Reviewing, rejected, withdrawn |
| Reviewing | Shortlisted, interview, rejected, withdrawn |
| Shortlisted | Reviewing, interview, rejected, withdrawn |
| Interview | Shortlisted, offer, rejected, withdrawn |
| Offer | Hired, rejected with documented resolution, withdrawn |
| Hired | Terminal |
| Rejected | Terminal, except audited correction |
| Withdrawn | Terminal for that job cycle |

A closed vacancy stops new submissions. Existing applicants remain accessible to authorized reviewers for legitimate completion and closure.

Closing a vacancy does not automatically reject every existing applicant. Offer a reviewed bulk resolution with an explicit confirmation and candidate-visible communication.

#### Status update transaction

Persist together:

- Current application status.
- Incremented revision.
- Actor.
- Timestamp.
- Reason.
- Candidate-visible message.
- Internal next step.
- Audit event.
- Deduplicated notification event.

A rejected transaction must leave all of these unchanged.

### 15.5 Evidence-based recruiter review

| Requirement | Candidate evidence | Review state | Suggested human question |
|---|---|---|---|
| Spreadsheet experience | Inventory project | Supported | How did you identify incorrect entries? |
| Customer communication | No selected evidence | Needs confirmation | Describe a difficult customer interaction |
| Weekend availability | Explicitly unavailable | Conflict | Is the schedule flexible? |
| Preferred ERP experience | Course certificate | Optional | Which operations did you practice? |

No applicant ranking score.

No automatic rejection.

No school prestige weighting, personality prediction, camera-based assessment or demographic inference.

Future interview functionality includes independent scorecards, scheduling, rescheduling, timezone display and calendar export.

---

## 16. AI strategy and provider evaluation

### 16.1 Launch recommendation

**Ship the competition product and initial live pilot with hosted inference disabled.**

The product has enough meaningful differentiation through trusted publishing, evidence-based guidance and application transparency.

Inference should be introduced only when it produces measured editorial improvements.

### 16.2 Data eligibility matrix

| Data | Local processing | First-party authorized processing | Cloudflare editorial AI | Free Gemini experiment |
|---|---|---|---|---|
| Synthetic jobs | Yes | Yes | Conditional | Conditional |
| Approved public, non-personal job text | Yes | Yes | Conditional | Conditional |
| Public occupation guides | Yes | Yes | Conditional | Conditional |
| Candidate resumes | Yes | Restricted | No | No |
| Personal evidence | Yes | Restricted | No | No |
| Candidate preferences | Yes | Restricted | No | No |
| Employer drafts | Yes | Restricted | No | No |
| Application snapshots | Restricted | Restricted | No | No |
| Interview notes | Restricted | Restricted | No | No |
| WhatsApp forwards | Local first | Restricted | No | No |
| Raw PDFs and screenshots | Local first | Restricted | No | No |
| Private-derived embeddings | Restricted | Restricted | No | No |
| Unknown provenance | Restricted | Review required | No | No |

Redaction alone does not make private material eligible for external inference.

### 16.3 Cloudflare Workers AI

[Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) currently provides **10,000 neurons per day** on the Free plan, resetting at midnight UTC.

The [data handling policy](https://developers.cloudflare.com/workers-ai/platform/data-usage/) describes standard stateless inference processing, retention exceptions, operational metadata and restrictions associated with additional logging or stateful features.

Cloudflare also imposes safeguards for consequential employment-related use in its [service-specific terms](https://www.cloudflare.com/service-specific-terms-other-terms/).

#### Optional model candidate

`@cf/google/gemma-4-26b-a4b-it`

The current [model documentation](https://developers.cloudflare.com/workers-ai/models/gemma-4-26b-a4b-it/) and [Gemma licensing information](https://gemma.ai/resources/apache-2/) make it a reasonable later evaluation candidate, subject to availability and terms revalidation.

Current listed neuron rates:

| Usage | Neurons |
|---|---:|
| 1 million input tokens | 9,091 |
| 1 million output tokens | 27,273 |
| Example 1,000 input tokens | 9.09 |
| Example 300 output tokens | 8.18 |
| **Example total request** | **17.27** |
| **36-request benchmark estimate** | **622** |

Internal limits should initially be substantially lower than the provider allowance.

- Maximum 1,000 neurons per day.
- Maximum 50 attempts per day.
- Maximum two requests per minute initially.
- Atomic reservation against estimated worst-case usage.
- No paid provider plan or automatic overage.
- No background requirement to make inference calls.

The [current Workers AI rate-limit documentation](https://developers.cloudflare.com/workers-ai/platform/limits/) lists a standard text-generation limit of 300 requests per minute for eligible models, but the product should remain well below it.

### 16.4 Gemini verification

Google's current [Gemini API terms](https://aistudio.google.com/docs/terms) restrict services to developers meeting the relevant age and professional-use conditions and prohibit API clients likely to be accessed by under-18s.

Unpaid service inputs must exclude sensitive, confidential and personal information. Additional geographic restrictions apply, including paid-service requirements for clients made available in the EEA, Switzerland and the UK.

India appears in the [available regions](https://aistudio.google.com/docs/available-regions).

#### Owner-reported model preferences

| Preference | Current model identifier found | Published status | Owner-reported RPD |
|---:|---|---|---:|
| 1 | `gemini-helium` | Non-preview listing | 20 |
| 2 | `gemini-4-hydrogen` | Non-preview listing | 20 |
| 3 | `gemini-3.8-flash` | Non-preview listing | 20 |
| 4 | `gemini-3.6-flash` | Non-preview listing | 20 |
| 5 | `gemini-3-flash-preview` | Preview | 20 |
| 6 | `gemini-3.5-flash-lite` | Non-preview listing | 500 |
| 7 | `gemini-3.1-flash-lite` | Non-preview listing, earliest published shutdown 7 May 2027 | 500 |

Model availability and lifecycle can be checked in the [model catalog](https://aistudio.google.com/docs/models) and [deprecation schedule](https://aistudio.google.com/docs/deprecations).

**The reported request limits remain unverified for your particular project.** Google directs developers to AI Studio for active project-specific RPM, input TPM and RPD values. Limits operate at project level and daily request quotas reset at midnight Pacific time. See [Gemini rate limits](https://aistudio.google.com/docs/rate-limits).

Do not add these quotas together as guaranteed capacity.

#### Recommended Gemini decision

Skip the experiment unless the Cloudflare or deterministic evaluation establishes a genuine unmet editorial need.

If separately authorized later:

- Operate an independent adult-only editorial environment.
- Recheck eligibility, purpose, geography and current model terms.
- Start with `gemini-3.5-flash-lite`.
- Use one stronger model only for difficult synthetic cases if justified.
- Keep the experiment disconnected from the portal database.
- Do not reuse application keys.
- Require manual review of every resulting artifact.
- Retire unsupported models.
- Avoid routing systems and key rotation.

### 16.5 Safe AI boundary

The server-side inference workflow should accept a closed set of approved artifact types.

| Allowed request type | Example |
|---|---|
| Public skill alias proposal | Standard terminology for an occupation |
| Public requirement classification | Separating required and preferred criteria |
| Generic interview practice | Junior Java SQL exercise |
| Public copy suggestion | Improving a reviewed non-personal job narrative |

Reject unknown types, arbitrary text and material without approved provenance.

Include:

- Input hash.
- Approval reference.
- Prompt revision.
- Schema revision.
- Model version.
- Input and output size limits.
- Cost reservation.
- Strict output validation.
- Human review state.

Models must have no tool access, URL retrieval authority, database access or publishing capabilities.

Cache only approved public results using the complete relevant version key.

#### Reusable occupation kits

Generate a generic junior Java preparation kit once. It may contain:

- A 20-minute SQL exercise.
- A short assessment rubric.
- A simple application project.
- Interview practice questions.

The candidate's own device or first-party rules select relevant activities based on their circumstances.

The provider never receives the candidate profile or an individualized request.

### 16.6 AI benchmark

Use 36 labeled synthetic or independently approved samples.

| Category | Samples |
|---|---:|
| Multi-role notices | 6 |
| Mixed-language notices | 6 |
| Missing or ambiguous dates | 6 |
| Salary and stipend ambiguity | 6 |
| Duplicate and revised jobs | 6 |
| Walk-ins and application-method ambiguity | 6 |
| **Total** | **36** |

Evaluate three workflows:

1. Manual review.
2. Deterministic extraction and review.
3. Deterministic extraction with optional assisted suggestions.

Measure field accuracy, critical-fact correctness, median reviewed completion time, correction count, observed privacy leakage and usage.

#### Go/no-go thresholds

- At least 20% faster median reviewed completion than the deterministic baseline.
- No reduction in critical-field correctness.
- Zero invented critical facts accepted.
- Zero observed private data leakage.
- Every accepted field traceable to evidence.
- Successful operation with the provider unavailable.
- Actual usage within the internal cap.

Run malicious-document and private-data boundary tests against a local capturing test adapter. Do not conduct unauthorized adversarial testing against a third-party model provider.

---

## 17. SEO, public previews and organic distribution

### 17.1 Route policy matrix

The following describes the intended production configuration. The competition and staging environments override indexing with `noindex`.

| Route | Access | Rendering | Indexing | Structured data | Preview | Cache |
|---|---|---|---|---|---|---|
| `/` | Public | SSR or prerender | Yes | WebSite, accurate Organization | Brand | Public bounded |
| `/jobs` | Public | SSR | Yes | Breadcrumbs, appropriate list metadata | Jobs collection | Public bounded |
| `/jobs/[slug-id]` | Public | SSR | Eligible live listings | JobPosting when qualified | Unique job image | Expiry-aware |
| Closed job | Public | SSR | Evaluate continued usefulness | Remove JobPosting | Closed state | Revalidate |
| Removed job | Public | SSR | 404 or 410 | None | Generic | Short bounded |
| `/companies/[slug-id]` | Public | SSR | Verified useful pages | Accurate organization | Company | Public |
| `/roundups/[slug-id]` | Public | SSR | Substantive public editions | Collection metadata | Unique roundup | Revalidate |
| `/events/[slug-id]` | Public | SSR | Genuine useful events | Eligible event metadata only | Event | Expiry-aware |
| `/career-guides/*` | Public | SSR or prerender | Original substantive guides | Appropriate article metadata | Guide | Public |
| Arbitrary search filters | Public | SSR | Generally noindex | None | Generic | Bounded |
| `/compare-job` | Public | Client processing | Noindex | None | Generic | No private data |
| `/me/*` | Authenticated | Private SSR | Noindex | None | Generic | Private, no-store |
| `/org/*` | Authorized | Private SSR | Noindex | None | Generic | Private, no-store |
| `/desk/*` | Authorized | Private SSR | Noindex | None | Generic | Private, no-store |
| `/admin/*` | Authorized | Private SSR | Noindex | None | Generic | Private, no-store |
| Authentication and invitations | Restricted | Dynamic | Noindex | None | Generic | No-store |
| Protected documents | Restricted | Authorized response | Noindex | None | None | No-store |
| Competition routes | Synthetic only | Prerender/client | Noindex | No job schema | Labeled demo | Static public assets only |

### 17.2 Google JobPosting rules

Google's [JobPosting documentation](https://developers.google.com/search/docs/appearance/structured-data/job-posting) requires truthful, accessible, authorized vacancies and a genuine application route.

Generate job schema only when relevant required facts are verified.

Key requirements:

- Original employer posting date.
- Accurate hiring organization.
- Genuine role title.
- Complete equivalent job description.
- Appropriate physical location or permitted remote information.
- Valid expiry when known.
- Correct salary basis where published.
- Current accessible application method.
- Permission to represent the vacancy.

Additional decisions:

- Do not classify hybrid work as fully remote.
- Do not translate CTC into unverified base salary.
- Omit unsupported optional properties.
- Omit the entire job schema when required information is missing.
- Never attach JobPosting to synthetic fixtures, search results, roundups or generic job fairs.
- Assert direct application only when the real workflow meets Google's definition.

On closure:

1. Disable application controls.
2. Remove active job structured data.
3. Remove the listing from the active job sitemap.
4. Refresh cached representations.
5. Display the closure and relevant alternatives.
6. Optionally notify eligible search services using supported mechanisms.

The [Google Indexing API](https://developers.google.com/search/apis/indexing-api/v3/using-api) remains an optional later integration for permitted content types.

### 17.3 Organic search foundations

- Configured production canonical origin.
- Stable immutable identifier within human-readable routes.
- Correct redirects for outdated slugs.
- Unique page titles and descriptions.
- Semantic HTML and breadcrumbs.
- Searchable public text without JavaScript.
- XML sitemap index and category-specific sitemaps.
- Honest `lastmod` values.
- Lowercase brand metadata.
- Robots directives appropriate to each route.
- Search Console URL-prefix verification.
- Bing Webmaster Tools.
- Legitimate inbound links and original useful editorial pages.

Robots rules do not provide access control.

Do not promise a particular ranking or indexing speed.

### 17.4 Social previews

Use the [Open Graph protocol](https://ogp.me/) and X card metadata directly in initial HTML.

Generate original 1200 × 630 images with:

- Role.
- Employer.
- Location or arrangement.
- Confirmed deadline where useful.
- Restrained brand identity.
- Local-script and ₹ support.
- Safe text wrapping and crop margins.

Roundup images show theme and edition date.

Prefer generating public preview assets when publishing and regenerating only on relevant revisions. A browser or controlled build process can generate trusted images from approved public fields, reducing runtime CPU requirements.

Requirements:

- Absolute HTTPS URLs.
- Correct MIME type.
- Public access without cookies.
- Versioned image paths.
- No expiring signatures.
- Fallback artwork.
- No candidate names, private workspace identities or invitation information.

External social platforms may retain cached previews after an update. Provide reliable public source pages even when a third-party preview has not refreshed.

---

## 18. PWA, accessibility and performance

### 18.1 Installation requirements

The manifest includes:

- Stable application ID.
- Name and short name.
- Start URL and scope.
- Standalone display.
- Theme and background colors.
- 192px and 512px icons.
- Maskable icon.
- Apple touch icon.

Use HTTPS and feature-detected installation controls.

The current [MDN PWA installation guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) describes considerable browser variation.

| Device | Required experience |
|---|---|
| Android Chrome | Supported installation workflow |
| Android alternative browsers | Supported installation or shortcut guidance |
| iPhone and iPad | Share → Add to Home Screen guidance where supported |
| Windows Chrome and Edge | Desktop installation and normal browser use |
| macOS Safari | Add to Dock where supported |
| Desktop Firefox | Fully usable browser fallback |
| WhatsApp in-app browser | Public deep link and safe external-browser handoff |

### 18.2 Offline policy

The service worker should initially cache only:

- Versioned static application assets.
- Local fonts and icons.
- An offline explanation page.

Later add small allowlisted public caches with explicit last-updated information.

Never cache in a shared cache:

- Authenticated HTML.
- Authentication callbacks.
- Candidate profiles.
- Resumes.
- Application snapshots.
- Signed files.
- Employer applicant lists.
- Administrative records.

Purge any user-scoped local state during logout, account switching and appropriate access revocation.

Do not publish or submit applications while offline.

Use an update-available notification. Avoid taking control of a page with unsaved forms. Maintain a rollback plan for an incompatible service worker.

### 18.3 Accessibility acceptance criteria

Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/).

Verify:

- Full keyboard operation.
- Proper landmarks and heading levels.
- Visible focus.
- Text contrast.
- Screen-reader labels and status announcements.
- Keyboard alternatives to dragging.
- Dialog focus management.
- Browser zoom and text scaling.
- Reduced motion.
- Error identification and recovery.
- Safe-area spacing.
- Correct localized names, dates and currency.

Test widths of **320, 360, 390, 768, 1024 and 1440+ pixels**.

Include long Indian names, long role titles, uninterrupted words and selected Devanagari text.

Playwright's [accessibility testing guidance](https://playwright.dev/docs/accessibility-testing) supports automated checking with axe. Manual verification remains necessary.

### 18.4 Performance budgets

| Measure | Proposed target |
|---|---:|
| Public initial JavaScript | ≤120 KB compressed |
| Public initial CSS | ≤35 KB compressed |
| Typical initial job-page transfer | ≤250 KB compressed |
| Public preview image | Preferably ≤200 KB |
| LCP p75 | ≤2.5 seconds |
| INP p75 | ≤200 milliseconds |
| CLS p75 | ≤0.1 |
| Typical job-detail server response | Target ≤800ms under normal conditions |
| Local batch interaction | Responsive while processing a 25-row fixture |

Defer PDF tools, OCR, advanced editors, charts and optional features until needed.

Use laboratory measurements for the competition. Report actual p75 user experience only when adequate field measurements exist, following [Core Web Vitals guidance](https://web.dev/articles/vitals).

---

## 19. Security, privacy and operational readiness

### 19.1 Threat model

| Threat | Planned control | Verification |
|---|---|---|
| Cross-tenant access | Membership checks, scoped queries and RLS | Two unrelated organizations and a shared member |
| Insecure object access | Resource-level authorization for every request | Wrong-account and revoked-account access denied |
| Session theft | Secure cookies, verified session handling and MFA | Logout and revocation tests |
| CSRF | Origin validation, appropriate cookies and protected mutations | Cross-origin mutation rejected |
| XSS | Escaped rendering, restricted content and CSP | Untrusted job text remains inert |
| SQL injection | Typed inputs and parameterized queries | Validation and database integration tests |
| Unsafe external requests | Allowlisted adapters and controlled destinations | Arbitrary server-side URL retrieval unavailable |
| Unsafe redirects | Local return paths and approved protocols | External return locations rejected |
| Spreadsheet formulas | Safe export escaping and neutralized dangerous cells | Export fixtures remain inert |
| Malicious documents | Local processing, size limits and no raw applicant-file delivery | Oversized and unsupported files rejected |
| Spam and fraud | Rate controls, reporting, moderation and verification | Repeated submissions limited |
| Private cache leakage | Explicit cache policies | Fresh session and shared-device tests |
| Prompt injection | Allowed input types and isolated model adapter | Private canary data never reaches outbound payload |
| Insider misuse | Least privilege, exceptional access logs and review | Support access requires a recorded purpose |
| Duplicate execution | Idempotency and database constraints | Concurrent retry tests |
| Lost updates | Expected-version checks | Conflicting edits require reconciliation |

Follow established guidance including [OWASP logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html), [file uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) and [CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

### 19.2 India-specific privacy readiness

The release plan must account for India's staged DPDP commencement.

The [official government commencement update](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151&lang=1&reg=48) identifies 13 May 2027 as the scheduled effective date for key Data Principal rights and Data Fiduciary obligations.

The [published DPDP Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) establish important requirements around notices, safeguards, breach reporting, retention and children's data.

#### Launch decisions

- Allow public browsing without behavioral tracking.
- Restrict the initial real-account pilot to adults.
- Present age and purpose information before account creation.
- Review the adequacy of the age-assurance process before accepting real accounts.
- Do not collect identity documents by default.
- Review a compliant minor-account design separately.
- Publish clear privacy, grievance and contact information.
- Maintain records of processing purposes and processors.
- Support access, correction, export, withdrawal and deletion.
- Prepare for applicable nomination rights.
- Define a process for handling requests within applicable periods.

#### Important retention conflict

The notified rules include minimum retention requirements for specified processing-related information and logs, including a one-year provision under Rule 8(3) for the purposes identified there.

A blanket promise of immediate permanent deletion would be unsafe.

Before launch, obtain a determination of how those rules apply to the specific platform, its processors, application snapshots, operational records and relevant processing purposes.

Design deletion to remove routine product access promptly and isolate lawfully retained material.

#### CERT-In obligations

Assess applicability of the [CERT-In directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf) and [official FAQ](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf).

Where applicable, relevant requirements include:

- Reporting covered incidents within six hours of awareness.
- Maintaining specified ICT logs for a rolling 180-day period.
- Appropriate Indian jurisdiction and production arrangements.
- Synchronized system clocks.
- Identified incident contacts.

The future DPDP breach workflow must also account for applicable prompt notifications and the detailed reporting period of 72 hours unless extended.

The availability of one full-time working developer is a genuine operational constraint. A live sensitive-data service needs an incident coverage arrangement.

These findings inform the architecture. They do not constitute a compliance certification or legal opinion.

### 19.3 Proposed retention policy

Subject to the legal and processor review above.

| Data | Operational proposal |
|---|---|
| Raw imported chat and documents | Local processing whenever practical. Restricted server copies expire promptly, preferably within 24–72 hours |
| Unpublished normalized drafts | Review after 30 days of inactivity |
| Public job revisions | Retain useful non-personal history |
| Candidate profile | Active account lifecycle and applicable deletion process |
| Resume versions | Candidate-controlled versions, subject to submission retention |
| Application snapshots | Purpose-limited retention after hiring closure, with a reviewed initial proposal of 180 days |
| Internal notes | Restrict to the active hiring purpose |
| Security logs | Applicable statutory and operational requirements |
| Restricted compliance records | Isolated retention under the legally reviewed schedule |
| Backups | Rotating encrypted retention with documented deletion propagation |

Do not launch until the final schedule is reconciled with the relevant legal requirements.

### 19.4 File handling

Prefer controlled resumes generated from structured data.

Do not provide recruiters with unreviewed raw uploads during the initial pilot.

Where private objects become necessary:

- Private bucket.
- Randomized object paths.
- Explicit storage policies.
- No public listing permissions.
- Authorization before every sensitive download.
- No private document URLs in analytics or logs.
- Strict download response headers.
- Separate storage backups.
- Malware isolation and scanning before raw-file distribution.

### 19.5 Hosting data-use implications

[Vercel's current terms](https://vercel.com/legal/terms) restrict Hobby use to personal or non-commercial purposes. They also describe model training and associated sharing for Hobby and trial plans unless the applicable team setting is disabled.

Review and opt out of model training before any real data processing. Review this before deploying even a synthetic project if the configuration could affect the earlier website.

Vercel's [Data Processing Addendum](https://vercel.com/legal/dpa) also includes restrictions concerning sensitive and special-category customer data.

This creates an additional production gate for recruitment content, particularly unsolicited resume narratives and free-text notes.

A suitable deployment must either reliably exclude the restricted material or use a processor and agreement appropriate to the real data categories.

---

## 20. Numerical infrastructure and cost plan

### 20.1 Baseline workload

Planning assumptions for one month:

| Workload | Volume |
|---|---:|
| Candidates | 100 |
| Employer organizations | 5 |
| Employer and operational members | Up to 20 |
| Jobs | 100 |
| Applications | 500 |
| Import batches | 10 |
| Imported rows | 250 |
| Public page views | 10,000 |
| Private workspace page views | 5,000 |
| Public preview requests | 2,000 |
| CI runs | 40 |
| Deployments | 40 |

The 500-application workload intentionally exercises more activity than the initial demonstration needs.

### 20.2 Supabase Free capacity

Current [Supabase pricing](https://supabase.com/pricing) lists:

- Two active free projects subject to account-level conditions.
- 500 MB database capacity per project.
- 1 GB file storage.
- 5 GB uncached egress.
- 5 GB cached egress.
- 50,000 monthly active users.
- No included production-grade managed backup guarantee.
- Free projects may pause after inactivity.

Confirm actual unused project capacity before creating anything. Do not alter or repurpose the legacy application's project.

#### Database estimate

| Data group | Proposed monthly footprint |
|---|---:|
| Accounts, organizations and memberships | 1 MB |
| Candidate profiles and evidence | 3 MB |
| Resume versions | 2.4 MB |
| Jobs, revisions and requirements | 5 MB |
| Application snapshots | 14 MB |
| Intake and provenance | 1 MB |
| Events and notifications | 5 MB |
| Moderation, distribution and supporting records | 3 MB |
| **Estimated logical data** | **34.4 MB** |
| Index, row and database overhead allowance | Approximately 52 MB |
| Operational growth and system reserve | 40 MB |
| **Working estimate** | **126 MB** |

This represents roughly 25% of a 500 MB database.

Expect approximately 12,000–20,000 logical records across the data groups depending on normalized evidence and event history.

Measure actual database and index sizes immediately after seeding and again after application-volume testing.

#### Object storage estimate

| Object type | Estimate |
|---|---:|
| 100 public job previews × 150 KB | 15 MB |
| 25 collection/company previews | 4 MB |
| Temporary approved documents | 25 MB |
| Optional 100 controlled resume files × 250 KB | 25 MB |
| Other assets and safety allowance | 31 MB |
| **Estimated object footprint** | **100 MB** |

Prefer on-demand resume generation to storing a duplicate PDF for every application.

#### Egress estimate

| Traffic source | Monthly estimate |
|---|---:|
| 15,000 bounded application data responses × 20 KB | 300 MB |
| 500 resume views × 250 KB | 125 MB |
| Authentication and secondary requests | 150 MB |
| Public image origin traffic | 300 MB |
| Backups and operational exports | 600 MB |
| Additional allowance | 300 MB |
| **Estimated total** | **1.78 GB** |

Model the uncached and cached buckets separately during measurement. Avoid assuming that unused capacity in one bucket automatically compensates for exhaustion in another.

At triple this workload, this estimate could exceed the free uncached allowance if caching and payload controls are ineffective.

### 20.3 Vercel Hobby estimate

Subject to eligibility, the [current Hobby documentation](https://vercel.com/docs/plans/hobby) and [platform limits](https://vercel.com/docs/limits) provide the following planning baseline.

| Resource | Current listed allowance | Proposed workload |
|---|---:|---:|
| CDN requests | 1,000,000 | 150,000 |
| Function invocations | 1,000,000 | 30,000 |
| Fast data transfer | 100 GB | Approximately 5 GB |
| Fast origin transfer | 10 GB | Approximately 1.5 GB |
| Active CPU | 4 hours | 0.42 hours at 50ms × 30,000 |
| Provisioned memory | 360 GB-hours | Approximately 5 GB-hours under assumed execution |
| Image transformations | 5,000 | Prefer pregenerated images |
| Build duration | 45 minutes per deployment | Target under 5 minutes |
| Deployments | 100 per day | Approximately 1–3 per active day |

Real SSR CPU, provisioned memory and origin transfer must be measured from the deployed application.

These resources may be shared with other work under the same account. Protect the legacy project's availability.

### 20.4 Cloudflare fallback

Use SvelteKit's [Cloudflare adapter](https://svelte.dev/docs/kit/adapter-cloudflare) if Vercel eligibility or practical capacity prevents the contest deployment.

The current [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) specify:

| Resource | Workers Free |
|---|---:|
| Dynamic requests | 100,000 per day |
| CPU time | 10ms per applicable request |
| Memory | 128 MB |
| Worker size | 64 MiB uncompressed |
| Individual static asset | 25 MiB |

The CPU restriction is significant. Cloudflare's documentation specifically identifies SSR and authentication as potentially heavier workloads.

Prefer prerendered demonstration content and browser-based processing. Measure dynamic requests before treating Workers Free as a live production hosting solution.

A `workers.dev` deployment is a separate hostname. It cannot assume ownership of `hireaible.vercel.app`.

### 20.5 Additional operating costs

| Resource | Initial estimate | ₹0 approach |
|---|---:|---|
| Authentication | Approximately 120 monthly identities | Google OAuth if verified and approved |
| Transactional email | 0 required messages | Manual invitations and in-app notifications |
| WhatsApp API | 0 | User-controlled sharing |
| Scheduled runs | Roughly 12,000 lightweight monthly checks across schedules | Bounded database cron jobs |
| AI inference | 0 | Disabled |
| Optional AI benchmark | Approximately 622 neurons | Approved free evaluation only |
| CI | 40 × 8 Linux minutes | Approximately $1.92 of included compute under current pricing |
| Preview image generation | 125 initial images | Pregeneration |
| Backup storage | Approximately 1–2 GB initially | Existing authorized encrypted storage, subject to availability |

[GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) currently lists included compute for GitHub Free and a standard Linux two-core rate of $0.006 per minute. Confirm available account capacity and disable paid overage.

### 20.6 Thresholds and hard stops

| Utilization | Automatic or operational response |
|---|---|
| 70% | Alert, investigate growth, reduce optional image work and review query costs |
| 90% | Stop optional processing, nonessential imports and expensive analytics. Protect existing applications |
| 100% | Stop affected writes or new intake safely. Preserve truthful status and recovery information |

Measure limits across the relevant reset windows.

Never configure paid overage without separate approval.

#### Upgrade decision

A paid or alternative deployment becomes necessary when:

- Hosting terms exclude the intended use.
- Required authentication domain verification cannot be satisfied.
- Required legal retention cannot be achieved.
- Reliable backups and recovery cannot be provided.
- Low-activity pauses become unacceptable.
- Normal workload approaches the protected capacity thresholds.

**₹0 is a reasonable competition target and a conditional pilot objective.** It is not a dependable long-term operating commitment.

---

## 21. One-month competition implementation plan

The recommended competition plan assumes **80 focused hours**, including testing and deployment.

Use the dated sprint at the beginning of this document. The four groups below are work packages that overlap. Start C08 after C04, then integrate one C09 submission and C10 response on day two. Complete the remaining candidate and employer flows on day three. Freeze features on day four. Protect 15 hours for C12–C14 on 25–26 December.

The core leaves 45 hours across four build days (11.25 hours per day). The standard scope leaves 65 hours (16.25 per day). Treat the standard build as a target contingent on measured progress. Reforecast daily using completed, tested work. Count parallel tasks only once and include review time.

**Fallback contract.** C09 includes one prefilled resume, a selectable text preview and browser print. C11 includes one local evidence change and its effect on a real requirement in the fixture. B03 adds polished PDF export and both complete simulations. Prioritize B03 among enhancements. If it slips, show the single working comparison in section 27 and omit unsupported controls. C03 supplies the static demo label and noindex rules from the first deploy. B04 adds install and offline support. Keep the demo free of real sharing and publishing even when connectivity is available.

### 21.1 Milestone overview

| Group | Milestone | 60-hour fallback | 80-hour standard | 100-hour stretch |
|---|---|---:|---:|---:|
| Group 1 | Deployable foundation and first published opportunity | 15h | 20h | 25h |
| Group 2 | Bulk publishing and WhatsApp distribution | 15h | 20h | 25h |
| Group 3 | Candidate and employer journeys integrated | 15h | 20h | 25h |
| Group 4 | Quality, release and evidence | 15h | 20h | 25h |
| **Total** | | **60h** | **80h** | **100h** |

### 21.2 Ticket conventions

- **C** — protected 60-hour competition core.
- **B** — additional standard-build work.
- **X** — optional stretch work.
- Estimates include the ticket's ordinary developer tests.
- Group four reserves a separate final 15 hours for integrated verification, fixes and submission.
- Release depends on satisfying the applicable acceptance criteria.

---

### Group 1 — Foundation and first working publication

**Objective:** A judge can open a deployed application, select a synthetic curator and publish one reviewed opportunity.

| ID | Scope and affected modules | Prerequisites | Acceptance criteria | Tests | Hours |
|---|---|---|---|---|---:|
| C01 | Originality baseline, project boundaries, fixture rules and environment separation | Competition window confirmed | Clean baseline documented, legacy unrelated, release policy defined | Manual repository and provenance review | 2 |
| C02 | SvelteKit foundation, design tokens, accessible navigation, CI and hosting | C01 | Responsive shell deployed to separate origin with `noindex` | Build, type checks, smoke test and keyboard review | 4 |
| C03 | Synthetic repository, three actors, reset and isolation | C02 | Different judge sessions cannot mutate each other's demonstration state | Session isolation, reset and forbidden production-mode tests | 4 |
| C04 | Job domain, validation, one-row intake, publication and public job page | C03 | One valid opportunity publishes and one invalid opportunity remains blocked | Unit validation, publish replay and mobile browser walkthrough | 5 |
| B01 | Local Supabase schema foundation and publication transaction proof | C04 | Empty migration succeeds and duplicate replay creates one persisted record | Database migration, uniqueness and authorization tests | 5 |
| X01 | Additional local policy and concurrency proof | B01 | Competing revisions produce an explicit conflict | Concurrent publication and unauthorized database tests | 5 |

**Core:** 15 hours.  
**Standard:** 20 hours.  
**Stretch:** 25 hours.

#### Group-one release gate

- Separate HTTPS deployment opens in an unauthenticated browser.
- No production credentials.
- Mobile layout works at 360px.
- Public synthetic job is clearly labeled.
- Curator publication changes the current session.
- Invalid publication is blocked.
- No modifications to the earlier application.

This is the first deployable milestone.

---

### Group 2 — Bulk intake, reconciliation and distribution

**Objective:** Demonstrate the daily operation that currently consumes your manual time.

| ID | Scope and affected modules | Prerequisites | Acceptance criteria | Tests | Hours |
|---|---|---|---|---|---:|
| C05 | Multi-paste, table/CSV/JSON normalization, mapping and representative batch | C04 | All 25 fixture rows are available for review, imported administrative flags ignored | Format fixtures, date wrappers, invalid fields and spreadsheet safety | 5 |
| C06 | Review states, duplicate detection, revision differences and resumable publication | C05 | Exactly 16 jobs created, zero on replay, failed rows remain recoverable | Fixture counts, retries, conflicts and closure tests | 5 |
| C07 | All-links distribution, compact roundup, preview, copy and correction handling | C06 | Exactly 15 unique active links after closure, durable public sample links and correction | Link order, duplicate selection, stale links and clipboard fallback | 5 |
| B02 | Review UX, saved batch state, keyboard navigation, row undo, edition differences and mobile refinements | C05–C07 | Curator can resume, correct and share a selected group without losing work | Keyboard walkthrough, narrow-screen review and partial-success recovery | 5 |
| X02 | Enhanced validation export, grouping, message chunks and source comparison | B02 | Oversized messages remain recoverable and split only between complete jobs | Long-message and multi-source regression | 5 |

**Core:** 15 hours.  
**Standard:** 20 hours.  
**Stretch:** 25 hours.

#### Group-two release gate

The complete publishing fixture must pass.

If time is slipping, reduce additional editing conveniences before sacrificing the reconciliation, repeat-safe publication and 15-link acceptance requirements.

---

### Group 3 — Candidate and employer journeys

**Objective:** One synthetic candidate can discover a suitable role, submit, receive a receipt and see an employer's interview decision.

| ID | Scope and affected modules | Prerequisites | Acceptance criteria | Tests | Hours |
|---|---|---|---|---|---:|
| C08 | Synthetic verified workspace, job studio, draft and application form | C03–C04 | Recruiter publishes an authorized internal job and unverified actor is blocked | Organization state and method validation | 4 |
| C09 | Candidate profile, selected resume, requirement review and internal application | C08 | Explicit submission creates one application and immutable snapshot | Duplicate tap, required answers and snapshot preservation | 5 |
| C10 | Employer applicant inbox, evidence panel, human decision and candidate-visible event | C09 | Recruiter moves the application to interview and candidate sees the event | Allowed transitions, internal-note privacy and authorization | 4 |
| C11 | External application tracking and basic next-action recommendations | C04, C09 | External navigation remains separate from application confirmation | External click, self-report and next-action tests | 2 |
| B03 | Functional single-column resume preview/export and worked evidence simulation | C09–C11 | Selectable A4 output and both worked scenarios give correct requirement coverage | PDF extraction, ₹, long names, hypothetical evidence and interview priority | 5 |
| X03 | Enhanced application history, multiple synthetic employers and interview preparation | B03 | Membership-specific review, withdrawal and richer candidate preparation work | Shared-member boundaries and status history | 5 |

**Core:** 15 hours.  
**Standard:** 20 hours.  
**Stretch:** 25 hours.

#### Group-three release gate

All three journeys must work during a continuous demonstration.

The candidate and recruiter should operate on the same synthetic application within the session, with explicit actor switching and no privileged live account.

Freeze new core features at the end of day four.

---

### Group 4 — Quality, hardening and submission

**Objective:** Produce a dependable competition release with evidence.

| ID | Scope and affected modules | Prerequisites | Acceptance criteria | Tests | Hours |
|---|---|---|---|---|---:|
| B04 | Manifest, offline explanation, public preview assets, metadata and update protection | Integrated group 3 build | Installable where supported, synthetic metadata protected, offline behavior honest | Manifest, raw HTML, cache and offline checks | 5 |
| X04 | Additional cross-device testing, accessibility improvements and recovery rehearsal | B04 | Extra device coverage and rehearsal evidence captured | Hardware and browser regression | 5 |
| C12 | Automated integrated regression, availability, privacy and fixture verification | C01–C11 | Core flows and exact fixture outcomes pass without AI | Playwright, axe, unit and production-bundle checks | 5 |
| C13 | Mobile, low-bandwidth, accessibility, layout and high-priority fixes | C12 | Critical flows usable at supported widths and no unresolved release-blocking defect | Physical phone, keyboard, zoom, network interruption | 5 |
| C14 | Release build, deployment smoke test, reset verification, walkthrough recording and submission evidence | C13 | Stable public release, original work evidence and reproducible two-minute demonstration | Clean-device test, fresh-session walkthrough and release checklist | 5 |

**Core:** 15 hours.  
**Standard:** 20 hours.  
**Stretch:** 25 hours.

#### Final competition totals

| Component | Hours |
|---|---:|
| Protected competition core | 60 |
| Standard enhancements | 20 |
| **Recommended competition release** | **80** |
| Optional stretch enhancements | 20 |
| **Maximum planned competition release** | **100** |

The last 15 hours remain protected in all three versions.

### 21.3 Cut-line policy

| When | Trigger | Response |
|---|---|---|
| End of day 1 | First published opportunity is not deployed | Drop X tickets immediately and reduce B01 scope before cutting C tickets |
| End of day 2 | Bulk review is incomplete | Drop optional grouping, enhanced exports and saved-filter refinements |
| End of day 3 | Internal application or recruiter workflow is unstable | Prioritize the application receipt, human status transition and next action |
| Start of day 4 | Critical defects remain | Freeze feature development |
| Final 48 hours | Deployment or onboarding issue | Use the last known working release and retain submission evidence |

These are aggressive estimates for a solo developer. The complete 80-hour plan assumes disciplined reuse of domain rules and Codex-assisted development. The smaller synthetic scope keeps that estimate plausible.

---

## 22. Post-competition implementation backlog

The complete product requires significantly more work than the competition build.

The following estimates assume the 80-hour competition release provides a reusable foundation. Re-estimate after reviewing actual code quality and extension costs.

### Phase P — Real opportunity publishing pilot

**Estimated 192 hours.**

This phase makes the product useful to real visitors before accepting internal applications.

| ID | Scope and modules | Depends on | Acceptance criteria and verification | Hours |
|---|---|---|---|---:|
| P01 | Hosting terms, privacy design, operational ownership | Competition completion | Hosting, data categories and escalation path reviewed manually | 12 |
| P02 | Fresh Supabase environment, migrations and database grants | P01 | Clean setup and denied unauthorized access, automated migration tests | 16 |
| P03 | Google OAuth, age gating, MFA and session lifecycle | P02 | Approved users authenticate, expired callback and revoked session tests pass | 20 |
| P04 | Curator roles, source registry and authorization | P03 | Only authorized users can review sources and publish, policy tests pass | 16 |
| P05 | Persistent imports, mapping, resumable editing and provenance | P04 | Batch survives reload and row retries, mixed-format fixtures pass | 24 |
| P06 | Publication transactions, revision history and freshness | P05 | 25-row fixture works against PostgreSQL, concurrency tests pass | 20 |
| P07 | Live distribution, collection editions and corrections | P06 | Actual public links revalidate, manually verified WhatsApp handoff | 16 |
| P08 | Public search, company pages, external tracking and basic guidance | P06 | A guest discovers and follows a real authorized application route | 16 |
| P09 | Reporting, takedowns, privacy requests and editorial controls | P03, P06 | Reports resolve and access/deletion paths have evidence | 16 |
| P10 | Monitoring, separate encrypted backups and recovery procedures | P02, P09 | Database and object restore drill reaches recovery targets | 20 |
| P11 | Pilot regression, device tests, release and feedback collection | P07–P10 | Real public publishing is safe and operationally supported | 16 |
| | **Phase total** | | | **192** |

#### Pilot P acceptance gate

- Verified, authorized and current external opportunities.
- Accurate WhatsApp links.
- Valid recheck and closure handling.
- Adult-only account onboarding.
- Proper editorial permissions.
- Moderation and privacy operations.
- Restore capability.
- No arbitrary CV collection.
- Confirmed hosting eligibility.

Suggested pilot size: 20 invited adult candidates, one curator and a small set of approved sources.

---

### Phase H — Verified employer and candidate application pilot

**Estimated 188 hours.**

| ID | Scope and modules | Depends on | Acceptance criteria and verification | Hours |
|---|---|---|---|---:|
| H01 | Organization verification, memberships, invitations and transfer | P11 | Two organizations and one shared user remain isolated, invite replay denied | 20 |
| H02 | Private career profile and evidence records | P03, P09 | Owner-only structured profile, export and correction tests pass | 20 |
| H03 | Resume Studio, private versions and local PDF extraction | H02 | Correct text extraction, A4 pagination and safe document processing | 24 |
| H04 | Employer job studio, job cycles and versioned questions | H01, P06 | Only verified authorized workspaces can open internal intake | 24 |
| H05 | Application snapshots, submission and withdrawal | H03–H04 | Duplicate, stale form, closure and historical snapshot tests pass | 24 |
| H06 | Authorized applicant inbox, decision events and notifications | H05 | Candidate receives one appropriate update, internal notes remain confidential | 20 |
| H07 | Career recommendations, evidence comparison and manual tracking | H02, P08 | Software and non-software cases produce explainable actions | 20 |
| H08 | Sensitive document access, retention and membership revocation | H05–H06 | Revoked users lose access immediately, deletion workflow verified | 16 |
| H09 | Employer pilot, security regression and operating rehearsal | H01–H08 | Invited employers complete the full workflow with recorded evidence | 20 |
| | **Phase total** | | | **188** |

#### Pilot H acceptance gate

Begin with approximately two verified organizations and 20–50 invited adult candidates.

Expand towards five employers and 100 candidates only after:

- Tenant isolation is demonstrated.
- Employer verification is operational.
- Application retention and access are clear.
- Response and closure procedures work.
- Incident response and restore rehearsals pass.

---

### Phase R — Production readiness and controlled public launch

**Estimated 172 hours.**

| ID | Scope and modules | Depends on | Acceptance criteria and verification | Hours |
|---|---|---|---|---:|
| R01 | Full responsive PWA experience and safe update handling | H09 | Supported devices install or use the fallback, private cache tests pass | 24 |
| R02 | Production SEO, sitemaps, previews and search verification | P11 | Authorized pages pass structured-data and crawler checks | 20 |
| R03 | Richer hiring permissions and independent review assignments | H06 | Manager and interviewer scope verified in database and browser tests | 24 |
| R04 | Saved searches, comparisons, aliases and engagement | H07 | Search relevance and notification preferences verified | 20 |
| R05 | Weekly plans, occupation guides and evidence simulation | H07 | Replanning preserves completed work and respects constraints | 24 |
| R06 | Monitoring, analytics privacy, capacity and recovery improvements | H09 | Capacity targets measured and incident exercises completed | 24 |
| R07 | Production acceptance, documentation and gradual rollout | R01–R06 | No critical defects, operating procedures exercised | 16 |
| R08 | Conditional original-host migration and rollback rehearsal | R07, explicit authorization | Original paths, accounts, metadata and rollback validated | 20 |
| | **Phase total** | | | **172** |

The original-host transition is conditional. Production may continue on a separately approved hostname if that transition cannot be completed safely.

---

### Phase L — Long-term product expansion

**Estimated 292 hours for the identified extension backlog.**

| ID | Capability | Depends on | Acceptance criteria and verification | Hours |
|---|---|---|---|---:|
| L01 | XLSX ingestion and mapping | P05 | Bounded processing, formula safety and malformed workbook tests | 24 |
| L02 | Local multi-document OCR and batch PDF processing | P05 | Mixed-language notices reviewed, cancellation and memory limits verified | 28 |
| L03 | Authorized Greenhouse and Ashby adapters | P06 | Explicit source permissions, hidden listings excluded and updates reconciled | 24 |
| L04 | Additional resume templates, DOCX and bilingual export | H03 | Reading order, local scripts, links and versioning verified | 32 |
| L05 | Expanded occupation graph and verified learning resources | R05 | Attribution, prerequisites and Indian relevance manually validated | 28 |
| L06 | Text mock interviews and feedback exercises | R05 | Practice remains private and avoids personality inference | 24 |
| L07 | Conditional forms and advanced typed questions | H04–H05 | Older forms preserve application history, conditional validation passes | 28 |
| L08 | Interview scheduling, rescheduling, calendar export and scorecards | R03 | Timezone correctness and independent feedback verified | 24 |
| L09 | Conditional alerts, company research and offer comparison | R04–R05 | Opt-outs and accurate supported comparisons verified | 24 |
| L10 | Original poster, LinkedIn and short-form sharing templates | P07 | Outputs use approved public fields, local scripts and correct links | 20 |
| L11 | AI benchmark framework and privacy fixtures | P05 | All 36 labeled samples and deterministic baseline evaluated | 16 |
| L12 | Optional bounded editorial AI adapter | L11, provider approval | Go/no-go criteria and fallback tests pass | 20 |
| | **Phase total** | | | **292** |

### Overall planning estimate

| Release | Additional hours | Cumulative hours |
|---|---:|---:|
| Competition standard | 80 | 80 |
| Real publishing pilot | 192 | 272 |
| Internal application pilot | 188 | 460 |
| Production readiness | 172 | 632 |
| Identified expansion backlog | 292 | 924 |

The following figures express total effort in 20-hour workweeks for comparison only. Use the revised dates for competition delivery.

- **4 weeks** to competition release.
- **14 weeks cumulative** to an operational publishing pilot.
- **23 weeks cumulative** to an internal application pilot.
- **32 weeks cumulative** to the planned production baseline.
- **46 weeks cumulative** for the entire identified backlog.

Allow approximately 25–40% uncertainty for production work, particularly permissions, document handling, policy requirements and operating procedures.

External legal review, provider approval delays, employer onboarding and continuous moderation are additional calendar constraints. The figures above estimate development work.

---

## 23. Testing and traceability

### 23.1 Test strategy

| Layer | Tools | Responsibility |
|---|---|---|
| Unit | Vitest | Validation, matching, transitions and formatting |
| Database | Supabase local environment and SQL policy tests | Constraints, RLS, migrations and transactions |
| Integration | Server actions and test repositories | Authentication boundaries, publication and application behavior |
| Browser | Playwright | End-to-end journeys |
| Accessibility | axe plus manual testing | Keyboard, labels, screen-reader usability and contrast |
| Performance | Lighthouse and browser tooling | Initial size, laboratory performance and slow networks |
| Security | Authorized defensive checks and fixtures | Permissions, session safety, data boundaries and cache policies |
| Operations | Restore and rollback drills | Recovery capability and production procedures |

Avoid unauthorized testing against provider infrastructure. Perform workload and defensive security testing in approved local or isolated testing environments.

### 23.2 Requirement traceability matrix

| Test | User need | Tickets | Required outcome |
|---|---|---|---|
| T01 | Clean original project | C01–C02 | Earlier application untouched, new work dated |
| T02 | Judge isolation | C03 | Two independent sessions cannot observe changes |
| T03 | Multi-format intake | C05, P05 | Expected 25 normalized rows |
| T04 | Publishing counts | C06, P06 | Exactly 16 created and zero on replay |
| T05 | Walk-in correction | C06–C07, P07 | One time changes, two roles unchanged |
| T06 | WhatsApp accuracy | C07, P07 | Exactly 15 unique active links |
| T07 | Closed shared listing | C04, P06 | Old URL remains truthful and submission disabled |
| T08 | Broken external link | P04, P06 | Recheck state available, no false verification |
| T09 | Authentication decline or expiration | P03 | Safe recovery and intended local destination |
| T10 | MFA recovery | P03 | Recovery verified without privilege bypass |
| T11 | Two unrelated employers | H01 | Neither organization reads the other's protected records |
| T12 | User employed by both | H01, H06 | Access follows active authorized workspace |
| T13 | Revoked member | H01, H08 | Existing session cannot regain protected data |
| T14 | Candidate and curator boundaries | P04, H02 | Curator has no implicit access to candidate information |
| T15 | Double submission | C09, H05 | Exactly one application and receipt |
| T16 | Closing mid-application | H05 | Transaction resolves consistently and draft preserved |
| T17 | Historical snapshot | C09, H05 | Profile changes do not rewrite submission |
| T18 | Changed application form | H04–H05 | Candidate reviews new requirements without losing answers |
| T19 | Candidate withdrawal | H05 | New state and history visible to authorized parties |
| T20 | Recruiter decisions | C10, H06 | One event and notification with private notes separated |
| T21 | Evidence simulation | B03, H07 | Software and non-software examples match expected coverage |
| T22 | Interview preparation | H07, R05 | Urgent preparation supersedes lower-priority learning |
| T23 | PDF quality | B03, H03 | Selectable text, correct order, dates and local symbols |
| T24 | Public head without JavaScript | B04, R02 | Correct initial title, metadata and public image |
| T25 | Private metadata and caching | C12, P03, H08 | No private details in previews or shared caches |
| T26 | Slow network and offline | C13, R01 | Useful explanation, no offline submission |
| T27 | Responsive layout | C13, R01 | No page overflow at specified widths |
| T28 | Browser installation | B04, R01 | Supported install and functional fallback |
| T29 | Optional provider outage | L11–L12 | Critical functions continue |
| T30 | Private AI input | L11–L12 | Capturing test adapter receives no private material |
| T31 | Empty database migration | B01, P02 | All migrations complete successfully |
| T32 | Database and object restoration | P10, R06 | Independent restored environment is usable |
| T33 | Deployment rollback | C14, R08 | Previous artifact restored without silent data loss |
| T34 | Deletion and retention | P09, H08 | Access removed and restricted retention respected |
| T35 | Job indexing removal | R02 | Closed job removed from active search metadata |
| T36 | Organization suspension | H01, H08 | New intake and restricted access blocked immediately |
| T37 | Visual identity and usability across all three journeys | C02–C14 and later UI changes | Review section 5.7 captures, verify task clarity and retest fixes across affected screens |
| T38 | Immediate demo access and complete coverage | C03–C14 and every new feature | Open each indexed link in a fresh signed-out session. Verify prepared data, expected outcome, role switching, skip, refresh, reset, blocked storage and independent tabs. |
| T39 | Demo isolation and operating cost | C03, C12–C14 | Record browser requests with service workers blocked and repeat with the normal worker. Fail on unexpected hosts, API requests, sends, uploads or live credentials. Check that copied links contain no session data. |
| T40 | Lost receipt | C09, H05 | Commit, drop the response, close the job and retry. Return the original receipt once. Reject changed input under the same key. |
| T41 | Conflicting roles | H01, H06, R03 | A dual-role member cannot decide their own case or view reviewer notes as a candidate. Another authorized reviewer can act. |
| T42 | Correction across channels | C06–C07, P06–P08 | One corrected reporting time appears on the original link and both affected roundups. Two sibling roles stay unchanged. No private excerpt leaks. |
| T43 | Accessible task completion | C13, P11, H09, R07 | Run the three tasks in section 3.4 by keyboard and on mobile. Check screen reader announcements, focus after errors, accessible HTML alongside PDF and no duplicate entry. |
| T44 | Stale hiring decision | H05–H06 | Withdraw while a recruiter reviews. Reject a later stale transition and suppress any unsent obsolete invitation. |

### 23.3 Tests requiring real resources

| Test category | Local automation sufficient? | Additional requirement |
|---|---|---|
| Domain validation and matching | Yes | Synthetic fixtures |
| PostgreSQL constraints and RLS | Yes, initially | Isolated local Supabase |
| Actual Google OAuth | No | Approved OAuth project and registered callback |
| MFA enrollment and recovery | No | Approved test identity and authenticator |
| OAuth inside messaging browsers | No | Actual Android and iPhone installation with a live HTTPS origin |
| PWA installation | Partially | Physical devices and HTTPS deployment |
| WhatsApp copy and sharing | Partially | Actual WhatsApp clients with controlled test recipients where authorized |
| LinkedIn and X previews | No | Public HTTPS preview and approved testing accounts or tools |
| Search Console verification | No | Production domain access |
| Rich Results Test | Partially | Eligible HTML and eventually public production URL |
| Provider inference benchmark | No | Explicitly authorized provider account and approved inputs |
| Production restore | No | Separate authorized recovery environment and backup |
| Live deployment rollback | No | Controlled deployment with an existing recoverable artifact |
| Screen-reader experience | No | Actual assistive technologies and manual review |

#### Required hardware and browsers

- Android phone using Chrome.
- iPhone using Safari.
- iPad or representative tablet where available.
- Windows Chrome and Edge.
- Desktop Firefox.
- macOS Safari where available.
- WhatsApp in-app browsers on Android and iOS.

When a physical device is unavailable, document emulator results separately and leave that hardware-specific check unverified.

### 23.4 Release-blocking defects

A release must stop for:

- Cross-account or cross-organization exposure.
- Private content in public previews or caches.
- Publishing without authorization.
- Duplicate applications.
- Silent loss of an accepted submission.
- Fabricated critical listing information.
- A closed opening accepting new applications.
- Unrecoverable primary workflow failures.
- Raw private content reaching a hosted AI provider.
- An unreviewed mandatory hosting or legal condition for real data.

No tests in this document have been executed yet.

---

## 24. Monitoring, backup and recovery

### 24.1 Monitoring

Collect privacy-safe operational measurements.

| Signal | Proposed alert |
|---|---|
| Public job-page failures | Sustained error rate over 1% |
| Application submission errors | Any unexplained accepted-state inconsistency |
| Failed publication rows | Unexpected repeated failures |
| Outbox backlog | Oldest pending notification over 15 minutes |
| Source checks | Overdue beyond configured review interval |
| Database/storage consumption | 70%, 90% and 100% thresholds |
| Backup completeness | Missing scheduled backup |
| Repeated authorization errors | Unusual pattern requiring defensive review |
| Invalid private cache response | Immediate release blocker |

Operational logs should contain event type, non-sensitive request references, timing and error classes.

Exclude credentials, document content, form answers, private URLs, invitation tokens and applicant names.

### 24.2 Recovery objectives

| Release | Proposed recovery point objective | Proposed recovery time objective |
|---|---|---|
| Competition | Reconstructible synthetic fixtures | Within 2 hours |
| Publishing pilot | Up to 24 hours of recoverable editorial work | Within 24 hours |
| Internal application pilot | Target 1 hour or better, subject to demonstrated backup capability | Within 8 hours |
| Production | Business-approved target based on measured risk | Defined and exercised before scale |

The internal application pilot requires stronger recovery than the public publishing pilot. If the recovery target cannot be demonstrated on the free setup, postpone internal application intake or obtain an appropriate recovery solution.

### 24.3 Backup procedure

1. Export database roles, schema and data using supported tooling.
2. Back up custom managed-schema changes separately.
3. Copy private storage objects through an authorized backup workflow.
4. Encrypt backups with separately protected keys.
5. Retain configuration inventory without exposing secrets in source control.
6. Verify completion, object counts and integrity.
7. Restore to a separate environment.
8. Verify authentication configuration, ownership, RLS and application snapshots.
9. Replay required deletion records and reconciliation work.
10. Document measured recovery time.

Supabase's [backup documentation](https://supabase.com/docs/guides/platform/backups) and [backup and restore guide](https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore) describe relevant distinctions between database content, storage objects and custom managed-schema changes.

### 24.4 Free project pause recovery

If a free Supabase project pauses:

1. Display a truthful maintenance experience.
2. Stop new submissions and publication.
3. Restore through the authorized dashboard.
4. Verify schema, access policies and storage.
5. Resume pending work without duplicate delivery.
6. Recheck stale openings.
7. Restore service once verification passes.

Current [Supabase free-project pausing guidance](https://supabase.com/docs/guides/platform/free-project-pausing) describes a one-year dashboard restoration window.

Maintain independent backups regardless of that window.

Do not use synthetic traffic solely to evade provider inactivity controls.

---

## 25. Production migration and original hostname continuity

This phase begins only after judging and separate explicit authorization.

### 25.1 Prerequisites

- Confirm ownership and control of the original Vercel project.
- Confirm the intended use is eligible under current hosting terms.
- Verify account-wide and project-specific data settings.
- Approve the treatment of existing users and data.
- Inventory historical routes.
- Pin and verify the previous production deployment.
- Establish a tested fallback procedure.
- Confirm that the new environment uses fresh keys, database, auth and storage.

### 25.2 Proposed URL mapping

| Existing route | Transition |
|---|---|
| `/` | New homepage |
| `/jobs` | New jobs index |
| Existing job slug | Preserve where equivalent, otherwise map to a reviewed canonical job or informative closure |
| Existing filters | Translate compatible parameters |
| `/contact` | Preserve |
| `/updates` | Preserve or provide an equivalent updates page |
| Resume tool links | Redirect only to functionally appropriate replacements |
| Removed resources | Honest 404 or 410 where no genuine equivalent exists |
| Historical social links | Preserve meaningful destinations |

Do not redirect every obsolete job to the homepage.

### 25.3 Recommended cutover strategy

Use the original Vercel project to stage a new production artifact without releasing the existing hostname.

Vercel documents [staged production deployment and promotion](https://vercel.com/docs/deployments/promoting-a-deployment), which allows the tested production build to be promoted without rebuilding it.

Important precautions:

- A staged production build may use production environment settings.
- Isolate legacy integrations before testing the new build.
- Verify authentication redirects and canonical origins.
- Test existing service workers and browser caches.
- Prevent old local resume data from being silently adopted.
- Use fresh cookie names and explicit session cleanup where relevant.
- Keep legacy database and new database writes separate.
- Preserve production write history and avoid destructive schema rollback.

#### Cutover sequence

1. Inventory and verify the old deployment.
2. Confirm the new deployment and environment isolation.
3. Rehearse the switch in a controlled environment.
4. Restrict conflicting writes during final transition.
5. Deploy and validate the new production artifact at its staged URL.
6. Verify real response headers, redirects and authentication behavior.
7. Promote the tested artifact while retaining the existing hostname.
8. Monitor public and private operations.
9. Enable production indexing only after verification.
10. Retain the previous deployment until rollback risk is acceptable.

#### Rollback

Vercel's [Instant Rollback documentation](https://vercel.com/docs/instant-rollback) currently limits Hobby rollback to the immediately preceding production deployment.

Avoid unrelated production promotions during the migration window.

If rollback becomes necessary:

- Stop affected new writes.
- Preserve accepted new submissions.
- Restore the previous compatible artifact.
- Verify the original environment configuration.
- Avoid overwriting new records with older database snapshots.
- Reconcile pending writes through a controlled procedure.

Never delete or release `hireaible.vercel.app` hoping to reclaim it.

If hosting eligibility fails, retain the original site until a suitable arrangement is authorized. Exact host continuity may require an eligible paid plan. An approved free deployment on another hostname remains an alternative.

---

## 26. Risk register

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Challenge rejects name or concept reuse | Unknown | Critical | Verify participant-specific rules and disclose the earlier site |
| Development exceeds available hours | High | High | Protected 60-hour core and feature freeze |
| Vercel Hobby eligibility fails | Medium | High | Prevalidate terms and maintain Cloudflare-compatible deployment |
| Free database pauses | Medium | High | Independent competition sandbox and recovery procedure |
| Inaccurate imported opportunities | High | High | Field provenance, human approval and rechecks |
| Duplicate jobs or applications | Medium | High | Explicit reconciliation and database constraints |
| Employer fraud or misleading recruitment | Medium | Critical | Verification, escalation, fees review and suspension |
| Cross-tenant access | Medium | Critical | Live membership checks, RLS and assignment policies |
| Private information in uploaded documents | High | Critical | Local processing and controlled generated resumes |
| Age and privacy obligations overlooked | Medium | Critical | Adult-only pilot and legal review gate |
| Incident response exceeds operator capacity | Medium | Critical | Escalation coverage and operational rehearsal |
| Unreliable transactional email | High | Medium | OAuth, manual invitations and in-app updates |
| WhatsApp changes client behavior | Medium | Medium | Copy all and plain-text fallback |
| Search engine rejects job schema | Medium | Medium | Strict eligibility and original source verification |
| AI changes quota or model availability | High | Low | Zero-provider core and isolated optional adapter |
| Resume export breaks on Indian scripts | Medium | High | Font coverage and extraction regression |
| Loss of original hostname | Low | Critical | Retain existing Vercel project and never release hostname |
| Free platform monitoring is insufficient | Medium | High | Verify independent monitoring and lawful retention |

---

## 27. Two-minute competition demonstration

Use a continuous fictional scenario with a shared synthetic dataset.

The demonstration should focus on the problem you solve through your real community experience.

| Time | Demonstration | Intended takeaway |
|---|---|---|
| 0–12s | Explain the manual burden of collecting opportunities and the gap between finding a job and preparing for it | Real problem and authentic motivation |
| 12–32s | Open the curator desk and load the 25-row mixed-source batch | Multi-role intake and structured review |
| 32–47s | Show duplicate detection, missing evidence and publishing 16 approved roles | Accuracy and control |
| 47–60s | Close one opportunity and prepare the 15-link WhatsApp edition | Immediate community distribution value |
| 60–78s | Open a shared role as a candidate and inspect requirements | Useful public information |
| 78–93s | Demonstrate resume evidence and the Spring Boot/Docker simulation | Explainable career guidance |
| 93–105s | Choose a separate verified employer vacancy and submit the prefilled application | Transparent submission and receipt |
| 105–115s | Switch to the recruiter, review evidence and invite the applicant to interview | Human recruitment decision |
| 115–120s | Return to the candidate's updated next action | A connected employment journey |

Suggested closing line:

> hireaible helps communities publish trustworthy opportunities, candidates understand their next step, and employers respond to real evidence.

Clearly disclose that the demonstration uses original fictional information.

---

## 28. Release checklists

- [ ] Open the résumé and challenge links on a fresh phone and desktop. Pass T38–T39, reconcile the feature index with released functionality and confirm sample results are clearly labeled.

- [ ] For every release, complete T37 for the affected journeys and review the visual evidence against section 5.7.
- [ ] Run T40–T44 for implemented features. Track pilot-only checks separately. Rehearse the demo using only capabilities present in the chosen build.

### Competition release

- [ ] Participant eligibility and permitted dates confirmed.
- [ ] Previous website and name disclosed.
- [ ] Independent implementation and dated evidence preserved.
- [ ] New deployment separate from the original website.
- [ ] Public HTTPS link opens without authentication.
- [ ] Synthetic data clearly identified.
- [ ] All three demonstration actors work.
- [ ] No privileged account or production credentials.
- [ ] Exact 25-row publishing fixture passes.
- [ ] Exactly 15 valid links remain after the closure.
- [ ] Correction preserves previous URLs.
- [ ] Candidate application and recruiter response work.
- [ ] No inference provider required.
- [ ] Mobile layout and essential keyboard operations verified.
- [ ] Private caching and synthetic indexing controls verified.
- [ ] Demonstration resets successfully.
- [ ] Two-minute recording prepared.
- [ ] Submission-specific instructions followed.

### Live pilot

- [ ] Hosting use and data categories approved.
- [ ] Independent database, storage and OAuth configuration.
- [ ] Age-aware onboarding implemented.
- [ ] RLS and storage policies tested.
- [ ] MFA and recovery rehearsed.
- [ ] Invitation delivery and revocation tested.
- [ ] Source rights and organization verification operational.
- [ ] Reporting and moderation available.
- [ ] Privacy notice and retention schedule reviewed.
- [ ] Incident response coverage established.
- [ ] Database and object restore tested.
- [ ] Usage thresholds configured.
- [ ] No real applicant documents exposed through unauthorized channels.

### Production

- [ ] All pilot release gates remain satisfied.
- [ ] Real-world workload and capacity reviewed.
- [ ] Search engine eligibility validated.
- [ ] PWA installation and updates tested.
- [ ] Application history and deletion reconciliation verified.
- [ ] Monitoring and on-call process operational.
- [ ] Employer closure and grievance handling rehearsed.
- [ ] Gradual rollout approved.
- [ ] Domain migration separately authorized if applicable.
- [ ] Rollback meets the agreed recovery targets.

---

## 29. Smallest safe first implementation task

### C01 — Establish the independent competition project baseline

**Estimate: 2 hours after authorization and eligibility confirmation.**

The first implementation task should establish the project's independent identity and constraints.

Its scope is to:

1. Confirm the permitted implementation start date.
2. Record the starting repository state.
3. Confirm that no earlier implementation has been imported.
4. Establish the competition and production environment boundaries.
5. Define the first synthetic curator fixture and its expected outcome.
6. Document the core architecture decisions.
7. Establish the original design direction and evidence record.

#### Definition of done

- Independent project history is documented.
- The earlier site remains untouched.
- No production data or credentials are present.
- Competition and production behavior are explicitly separated.
- One fictional vacancy has defined validation and publication acceptance criteria.
- The next ticket can scaffold the selected application without unresolved routine technology decisions.

The first functional vertical workflow immediately follows this foundation.

**A curator reviews one structured opportunity, publishes it, opens its public page and generates its shareable link.**

Every subsequent implementation phase builds outward from that workflow.

---

## 30. Final planning assessment

The proposed architecture is appropriate for your experience and for the long-term product.

The highest-value competition features are:

1. **The publishing desk**, because it solves an existing recurring operational problem.
2. **The evidence and next-action experience**, because it gives candidates a concrete reason to return.
3. **The employer response journey**, because it demonstrates the platform's ability to complete the hiring loop.

The main unresolved issues concern competition eligibility, hosting suitability for real recruitment data and production operating capacity. None requires reducing the long-term product vision.

The **80-hour competition release** is the recommended target. The **60-hour version** is the protected fallback. The **100-hour version** adds refinement only after the core journeys are stable.

The full implementation remains a separate instruction.
