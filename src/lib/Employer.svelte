<script lang="ts">
  import { network } from "./network.svelte";
  import { studio, managed, link, type Session } from "./jobs";
  import { launch, question } from "./career";
  import Hiring from "./Hiring.svelte";
  let { session = $bindable() }: { session: Session } = $props();
  let job = $derived(studio.find((j) => j.company === session.workspace)),
    d = $derived(job && session.drafts[job.id]);
</script>

<h1>{session.workspace}</h1>
<div class="work spread">
  <section>
    <label>
      Employer workspace<select bind:value={session.workspace}>
        <option>Ledger House</option><option>Quay Finance</option><option>
          Pending Co
        </option>
      </select>
    </label>
    {#if job}
      <p>Verified · Recruiter access</p>
      <h2>Job studio</h2>
      {#if !d}<button
          class="primary"
          onclick={() => {
            if (job)
              session.drafts[job.id] = {
                description: job.description,
                pay: job.pay,
                question,
                published: false,
              };
          }}
        >
          Create {job.title} draft
        </button>
      {:else if !d.published}
        <h3>{job.title} · {job.place}</h3>
        <p>{job.requirement} · Apply here by {job.date}</p>
        <label>
          Responsibilities<textarea bind:value={d.description} maxlength="300"
          ></textarea>
        </label>
        <label>Pay<input bind:value={d.pay} maxlength="60" /></label>
        <label>
          Required availability question<select bind:value={d.question}>
            <option>{question}</option><option>How soon can you join?</option>
          </select>
        </label>
        <p>Answers · Immediately or In two weeks</p>
        <button
          class="primary"
          disabled={network.offline || !d.description.trim() || !d.pay.trim()}
          onclick={() => job && launch(session, job.id)}
        >
          Publish opening
        </button>
      {:else}<p role="status">{job.title} published in this tab.</p>{/if}
    {:else}<p>
        Verification pending. Publishing and applicant access are unavailable.
      </p>{/if}
  </section>
  {#if job}<section class="sheet">
      <h2>Applicant inbox</h2>
      {#each managed.filter((j) => j.company === session.workspace && (j === managed[0] || session.drafts[j.id]?.published)) as j (j.id)}
        <a class="back" href={link(j)}>Open {j.title} as candidate →</a>
        <Hiring bind:session job={j} />
      {:else}<p>Publish an opening to start receiving applications.</p>{/each}
    </section>{/if}
</div>
