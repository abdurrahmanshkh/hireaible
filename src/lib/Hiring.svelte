<script lang="ts">
  import { internal, type Session } from "./jobs";
  let { session = $bindable() }: { session: Session } = $props();
  let consent = $state(false),
    answer = $state<"" | "Immediately" | "In two weeks">("");
  let app = $derived(session.application);
  function apply() {
    if (
      !answer ||
      !consent ||
      app ||
      session.role !== "Candidate" ||
      session.closed.includes(internal.id)
    )
      return;
    session.application = {
      receipt: "HA-001",
      answer,
      evidence: "BCom · Excel invoice project",
      events: ["Received"],
    };
  }
  function advance(next: "Reviewing" | "Interview" | "Rejected") {
    if (
      session.role === "Recruiter" &&
      app &&
      app.events.at(-1) === (next === "Reviewing" ? "Received" : "Reviewing")
    )
      app.events.push(next);
  }
</script>

<section class="work">
  <h2>Accounts Assistant · Ledger House</h2>
  <p>Verified demo employer · Apply here by {internal.date}</p>
  {#if app}
    <p role="status">
      <strong>{app.receipt} · {app.events.join(" → ")}</strong>
    </p>
    <p>Mira Shah · {app.evidence} · Available {app.answer.toLowerCase()}</p>
    {#if session.role === "Recruiter"}
      {#if app.events.length === 1}<button
          class="primary"
          onclick={() => advance("Reviewing")}
        >
          Start review
        </button>
      {:else if app.events.length === 2}<p>
          Your decision appears in Mira’s candidate view.
        </p>
        <div class="actions">
          <button class="primary" onclick={() => advance("Interview")}>
            Invite to interview
          </button><button onclick={() => advance("Rejected")}>
            Decline application
          </button>
        </div>{/if}
    {:else}
      <p>
        {app.events.at(-1) === "Interview"
          ? "Ledger House invites you to an interview. Timing to follow."
          : app.events.at(-1) === "Rejected"
            ? "Ledger House has declined this application."
            : "Your application is on file."}
      </p>
      <a class="back" href="/demo/recruiter/">View as recruiter →</a>
    {/if}
  {:else if session.role === "Recruiter"}<p>
      No applications yet. Open the role above to apply as Mira.
    </p>
  {:else}
    <p>
      Share only Mira Shah’s name, BCom, Excel invoice project and answer below.
    </p>
    <label>
      When can you start?<select bind:value={answer}>
        <option value="">Choose availability</option><option>
          Immediately
        </option><option>In two weeks</option>
      </select>
    </label>
    <label class="confirm">
      <input type="checkbox" bind:checked={consent} />Share these details with
      Ledger House for this role
    </label>
    <button class="primary" disabled={!consent || !answer} onclick={apply}>
      Submit demo application
    </button>
  {/if}
</section>
