<script lang="ts">
  import { catalog, internal, link, type Session } from "./jobs";
  import { simulation, status, nextStep, evidence } from "./career";
  import Resume from "./Resume.svelte";
  let {
    session = $bindable(),
    tab = $bindable(),
  }: { session: Session; tab: string } = $props();
  let p = $derived(session.profile),
    software = $state(false),
    first = $state(false),
    second = $state(false),
    model = $derived(simulation(software, first, second));
  let tracked = $derived(catalog.filter((j) => status(session, j))),
    action = $derived(nextStep(session, tracked));
  const sections = [
    "summary",
    "skills",
    "experience",
    "project",
    "degree",
    "credentials",
    "languages",
  ] as const;
  const limits = [200, 140, 300, 450, 90, 120, 100];
</script>

<div class="work">
  <div class="actions">
    {#each ["Applications", "Resume Studio", "Career lab"] as t}<button
        aria-pressed={tab === t}
        onclick={() => (tab = tab === t ? "" : t)}
      >
        {t}
      </button>{/each}
  </div>
  {#if tab === "Resume Studio"}
    <h1>Resume Studio</h1>
    <p>
      Use fictional details only. Each version saves separately in this tab.
      Clear a section to omit it.
    </p>
    <div class="spread">
      <section>
        <label>
          Resume version<select
            value={p.version}
            onchange={() =>
              ([session.profile, session.general] = [
                session.general,
                session.profile,
              ])}
          >
            <option>Accounts</option><option>General</option>
          </select>
        </label>
        <details>
          <summary>Compare both versions</summary>
          {#each [p, session.general] as version}<h3>{version.version}</h3>
            <p>{version.project || "No project supplied"}</p>{/each}
        </details>
        <label>
          Candidate name<input maxlength="90" bind:value={p.name} />
        </label>
        <label class="confirm">
          <input type="checkbox" bind:checked={p.contact} />Include sample email
        </label>
        <label class="confirm">
          <input type="checkbox" bind:checked={p.educationFirst} />Put education
          before experience
        </label>
        {#each sections as k, i}
          <label>
            {k[0].toUpperCase() + k.slice(1)}
            {#if limits[i] > 140}<textarea
                maxlength={limits[i]}
                bind:value={p[k]}></textarea>{:else}<input
                maxlength={limits[i]}
                bind:value={p[k]}
              />{/if}
          </label>
        {/each}
      </section>
      <section>
        <div class="actions">
          <button
            class="primary"
            disabled={!p.name.trim()}
            onclick={() => window.print()}
          >
            Print / Save PDF
          </button> A4 · Single column
        </div>
        <p>Choose Save as PDF and disable browser headers and footers.</p>
        <details open>
          <summary>Accounts Assistant · Evidence review</summary>
          {#each evidence(p) as pair}<p>{pair.join(" · ")}</p>{/each}
          <a class="back" href={link(internal)}>Review opening →</a>
        </details>
        <div class="printable"><Resume {p} /></div>
        {#if !p.project.trim()}<p>
            Add a project that demonstrates one listed skill.
          </p>{/if}
      </section>
    </div>
  {:else if tab === "Career lab"}
    <h1>Career lab</h1>
    <p>
      Try a fictional profile. These scenarios never change your resume or
      predict hiring chances.
    </p>
    <div class="spread">
      <section>
        <label>
          Career path<select
            bind:value={software}
            onchange={() => {
              first = false;
              second = false;
            }}
          >
            <option value={false}>Accounting</option><option value={true}>
              Software
            </option>
          </select>
        </label>
        <p>
          Starting evidence · {software
            ? "Java and SQL"
            : "Bookkeeping and spreadsheets"}
        </p>
        <p>Required location · Navi Mumbai</p>
        <label class="confirm">
          <input type="checkbox" bind:checked={first} />Simulate {model
            .skills[0]}
        </label>
        <label class="confirm">
          <input type="checkbox" bind:checked={second} />Simulate {model
            .skills[1]}
        </label>
        <h2>Practice project</h2>
        <p>
          {software
            ? "Build a Spring Boot invoice API. Package it with Docker and document a working request."
            : "Record ten fictional ledger transactions in TallyPrime and prepare a sample GST invoice. Save the report."}
        </p>
      </section>
      <section class="sheet">
        <h2 aria-live="polite">{model.count} of 3 roles covered</h2>
        {#each model.rows as row}<h3>{row.title}</h3>
          <p>
            {row.missing.length
              ? "Review needed · " + row.missing.join(" and ")
              : "Covered in simulation"}
          </p>{/each}
        <p>
          {software ? "Pune Backend Associate" : "Pune Accounts Clerk"} · Excluded
          by location
        </p>
      </section>
    </div>
  {:else if tab === "Applications"}
    <h1>Applications</h1>
    <h2>{action}</h2>
    {#each tracked as j}
      <section class="entry">
        <a class="back" href={link(j)}>{j.title} · {j.company} →</a>
        <p>
          {session.applications[j.id]?.events.join(" → ") ??
            "Self-tracked · " + status(session, j)}
        </p>
        {#if status(session, j) === "Interview"}
          <h3>Interview preparation</h3>
          <p>
            Bring an example of {j.requirement}. Explain your contribution, a
            mistake you caught and how you verified the result. Ask about the
            team’s first-month priorities.
          </p>
        {/if}
        {#if !["Closed", "Withdrawn", "Rejected"].includes(status(session, j) ?? "")}
          <label>
            Follow-up reminder · in this tab<input
              type="date"
              min="2027-01-08"
              bind:value={session.reminders[j.id]}
            />
          </label>
        {/if}
      </section>
    {:else}<p>
        Apply to an opening or track an external application to start your
        history.
      </p>{/each}
  {:else if tracked.length}<button onclick={() => (tab = "Applications")}>
      {action} →
    </button>{/if}
</div>

<style>
  @media (min-width: 761px) {
    .spread > section:has(.printable) {
      position: sticky;
      top: 12px;
    }
  }
  @media (max-width: 460px) {
    .work .actions {
      gap: 4px;
    }
    .work .actions button:not(.primary) {
      padding-inline: 6px;
      flex: 1;
    }
  }
  .entry {
    border-top: 1px solid var(--rule);
    padding: 14px 0 24px;
  }
  .entry label {
    max-width: 320px;
  }
</style>
