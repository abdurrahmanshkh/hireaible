<script lang="ts">
  import { network } from "./network.svelte";
  import { internal, studio, type Session, type Job } from "./jobs";
  import { move, submit, question, evidence, owns } from "./career";
  import Resume from "./Resume.svelte";
  let {
    session = $bindable(),
    job = internal,
  }: { session: Session; job?: Job } = $props();
  let consent = $state(false),
    answer = $state("");
  let app = $derived(session.applications[job.id]),
    last = $derived(app?.events.at(-1)),
    recruiter = $derived(owns(session, job.id));
</script>

<section class="work">
  {#if app && (recruiter || session.role === "Candidate")}
    <h2>{job.title} · {job.company}</h2>
    <p role="status">
      <strong>{app.receipt} · {app.events.join(" → ")}</strong>
    </p>
    <p>{app.snapshot.name} · {app.question} {app.answer}</p>
    {#each evidence(app.snapshot) as pair}<p>{pair.join(" · ")}</p>{/each}
    <details>
      <summary>Submitted resume · {app.snapshot.version}</summary><Resume
        p={app.snapshot}
      />
    </details>
    {#if recruiter}
      <label>
        Private recruiter note<textarea maxlength="300" bind:value={app.note}
        ></textarea>
      </label>
      {#if last === "Received"}<button
          class="primary"
          disabled={network.offline}
          onclick={() => move(session, job.id, "Reviewing")}
        >
          Start review
        </button>
      {:else if last === "Reviewing"}<p>
          Your decision appears in the candidate’s history.
        </p>
        <div class="actions">
          <button
            class="primary"
            disabled={network.offline}
            onclick={() => move(session, job.id, "Interview")}
          >
            Invite to interview
          </button><button
            disabled={network.offline}
            onclick={() => move(session, job.id, "Rejected")}
          >
            Decline application
          </button>
        </div>{/if}
    {:else}
      <p>
        {last === "Interview"
          ? job.company + " invites you to an interview. Timing to follow."
          : last === "Rejected"
            ? "The employer declined this application."
            : last === "Withdrawn"
              ? "You withdrew this application."
              : "Your application is on file."}
      </p>
      {#if last !== "Rejected" && last !== "Withdrawn"}<button
          disabled={network.offline}
          onclick={() =>
            confirm("Withdraw this application?") &&
            move(session, job.id, "Withdrawn")}
        >
          Withdraw application
        </button>{/if}
      <a
        class="back"
        href={session.guided ? "/demo/tour/?step=6" : "/demo/recruiter/"}
        data-sveltekit-reload
        onclick={() =>
          (session.workspace = job.company as Session["workspace"])}
      >
        View as recruiter →
      </a>
    {/if}
  {:else if recruiter}<p>
      No applications yet. Open the role above to apply as a candidate.
    </p>
  {:else if studio.some((j) => j.id === job.id) && !session.drafts[job.id]?.published}<p>
      Sample draft · Applications are closed.
    </p>
  {:else if session.role === "Candidate"}
    <h2>Apply to {job.company}</h2>
    <p>Verified demo employer · Apply by {job.date}</p>
    {#each evidence(session.profile) as pair}<p>{pair.join(" · ")}</p>{/each}
    <label>
      Selected resume<select
        value={session.profile.version}
        onchange={() => {
          consent = false;
          [session.profile, session.general] = [
            session.general,
            session.profile,
          ];
        }}
      >
        <option>Accounts</option><option>General</option>
      </select>
    </label>
    <details>
      <summary>Review details for {session.profile.name}</summary><Resume
        p={session.profile}
      />
    </details>
    <a class="back" href="/?career=resume">Edit in Resume Studio →</a>
    <label>
      {session.drafts[job.id]?.question ?? question}<select bind:value={answer}>
        <option value="">Choose availability</option><option>
          Immediately
        </option><option>In two weeks</option>
      </select>
    </label>
    <label class="confirm">
      <input type="checkbox" bind:checked={consent} />Share this resume and
      answer with {job.company} for this opening
    </label>
    <button
      class="primary"
      disabled={network.offline ||
        !consent ||
        !answer ||
        !session.profile.name.trim()}
      onclick={() => submit(session, job.id, answer, consent)}
    >
      Submit demo application
    </button>
  {/if}
</section>
