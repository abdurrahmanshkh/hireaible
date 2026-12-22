<script lang="ts">
  import { network } from "./network.svelte";
  import { onMount, tick } from "svelte";
  import { inventory, link, listings, revisions, type Session } from "./jobs";
  import { active, compose, download } from "./messages";
  import { source, commit } from "./intake";
  let { session = $bindable() }: { session: Session } = $props();
  let origin = $state(""),
    title = $state("Navi Mumbai jobs"),
    intro = $state(""),
    compact = $state(false),
    short = $state(false),
    notice = $state(""),
    part = $state(0),
    preview = $state<HTMLTextAreaElement>();
  onMount(() => {
    origin = location.origin;
  });
  let selected = $derived(active(session, session.selected)),
    stale = $derived(session.selected.length - selected.length);
  let parts = $derived(
    compose(selected, origin, title, intro, compact, short ? 900 : 3500),
  );
  let index = $derived(Math.min(part, parts.length - 1));
  let invalid = $derived(
    !selected.length ||
      !!stale ||
      !title.trim() ||
      /https?:|www\.|\*|\p{Extended_Pictographic}/iu.test(title + intro),
  );
  let affected = $derived(
    session.editions.filter(
      (e) => e.ids.includes(inventory.id) && !e.updated.includes(inventory.id),
    ),
  );
  let latest = $derived(session.editions.at(-1));
  let signature = $derived(JSON.stringify(parts));
  function prepare() {
    if (invalid || session.editions.length >= 20) return;
    session.editions.push({
      ids: selected.map((j) => j.id),
      updated: [...session.updated],
      shared: false,
      signature,
    });
  }
  let full = $derived(
    compose(selected, origin, title, intro, compact, Infinity)[0],
  );
  let showFull = $state(false);
  async function copy(all = false) {
    showFull = all;
    await tick();
    if (invalid) return;
    try {
      await navigator.clipboard.writeText(all ? full : parts[index]);
      notice = all ? "Copied all jobs" : "Copied part " + (index + 1);
    } catch {
      preview?.focus();
      preview?.select();
      notice = "Select Copy from the text menu.";
    }
  }
  function correct() {
    if (
      !confirm(
        "Change Inventory Assistant only to 11:00 IST in this batch and " +
          affected.length +
          " editions?",
      )
    )
      return;
    const result = commit(session, [source(revisions[2])], [0], "Revision");
    session.updated = result.updated;
  }
</script>

<h2>WhatsApp edition</h2>
<p>
  Preview only · New visitors see the original sample. No messages are sent.
</p>
<div class="spread">
  <section>
    <details>
      <summary>Choose openings · {selected.length} active</summary>
      {#each listings(session) as j}<label class="confirm">
          <input
            type="checkbox"
            disabled={!!stale}
            value={j.id}
            bind:group={session.selected}
          />{j.title} · {j.place}
        </label>{/each}
    </details>
    <div class="actions">
      <button
        disabled={!!stale}
        onclick={() =>
          (session.selected = selected
            .slice()
            .sort((a, b) => a.place.localeCompare(b.place))
            .map((j) => j.id))}
      >
        Group by locality
      </button>
      <button
        disabled={!!stale}
        onclick={() => (session.selected = selected.map((j) => j.id).reverse())}
      >
        Reverse order
      </button>
    </div>
    {#if selected.length}
      <button
        onclick={() => {
          const j = selected[selected.length - 1];
          if (confirm("Close " + j.title + " in this demo?"))
            session.closed.push(j.id);
        }}
      >
        Close {selected.at(-1)?.title}
      </button>
    {/if}
    {#if stale}<p role="alert">
        {stale} unavailable. Review the new count before copying.
      </p>
      <button onclick={() => (session.selected = selected.map((j) => j.id))}>
        Confirm {selected.length} active links
      </button>{/if}
    <label>Heading<input maxlength="64" bind:value={title} /></label>
    <label>
      Introduction (optional)<input maxlength="120" bind:value={intro} />
    </label>
    {#if invalid && !stale}<p role="alert">
        Select live jobs and use plain text with a heading, no links or emoji.
      </p>{/if}
    <div class="filters">
      {#each ["All links", "Compact roundup"] as option, i}<button
          aria-pressed={compact === !!i}
          onclick={() => {
            compact = !!i;
            notice = "";
            showFull = false;
            part = 0;
          }}
        >
          {option}
        </button>{/each}
    </div>
    {#if !compact}<label class="confirm">
        <input
          type="checkbox"
          bind:checked={short}
          onchange={() => {
            showFull = false;
            part = 0;
          }}
        />Short parts · 900 characters
      </label>{/if}
    {#if session.live.includes(inventory.id) && !session.closed.includes(inventory.id)}
      <h2>Harbour notice · 12 Jan</h2>
      <p>
        Inventory Assistant only · 09:30 → 11:00 IST · {affected.length} affected
        editions ({affected.filter((e) => e.shared).length} shared)
      </p>
      {#if !session.updated.includes(inventory.id)}<button
          disabled={network.offline}
          onclick={correct}
        >
          Apply time correction
        </button>{:else}<p>Updated on the original link.</p>{/if}
    {/if}
  </section>
  <section>
    <strong>
      {selected.length} jobs · {compact || selected.length === 1
        ? "1 link"
        : selected.length + " links"} · {(showFull ? full : parts[index])
        .length} characters
    </strong>
    <textarea
      class="proof"
      aria-label="Message preview"
      readonly
      value={showFull ? full : parts[index]}
      bind:this={preview}></textarea>
    {#if parts.length > 1}<div class="actions">
        {#each parts as _, i}<button
            aria-pressed={index === i}
            onclick={() => {
              showFull = false;
              part = i;
            }}
          >
            Part {i + 1}
          </button>{/each}
      </div>{/if}
    <div class="actions">
      {#if parts.length > 1}<button
          disabled={invalid}
          onclick={() => copy(true)}
        >
          Copy all
        </button>{/if}
      <button class="primary" disabled={invalid} onclick={() => copy(showFull)}>
        Copy text
      </button>
      <button
        disabled={invalid}
        onclick={() => download("edition.txt", parts.join("\n\n"))}
      >
        Save text
      </button>
      <button
        disabled={invalid || session.editions.length >= 20}
        onclick={prepare}
      >
        Prepare edition
      </button>
    </div>
    <p role="status">{notice}</p>
    {#if latest && !latest.shared && latest.signature === signature && !invalid}<button
        onclick={() => {
          if (latest) latest.shared = true;
        }}
      >
        Mark as shared
      </button>{:else if latest && latest.signature !== signature}<p>
        Preview changed. Prepare a new edition.
      </p>{/if}
    {#each session.editions as e, i}
      <details>
        <summary>
          Edition {i + 1} · {e.shared ? "Marked shared" : "Prepared"} · {e.ids
            .length} jobs
        </summary>
        <p>
          {e.ids.filter((id) => session.closed.includes(id)).length} closed · {e.ids.filter(
            (id) => session.updated.includes(id) && !e.updated.includes(id),
          ).length} changed
        </p>
        {#if affected.includes(e) && session.updated.includes(inventory.id)}
          <p>
            Demo correction · Inventory Assistant at Harbour Logistics, Vashi on
            12 Jan 2027 now reports at 11:00 IST instead of 09:30 IST. {origin +
              link(inventory)}
          </p>
        {/if}
        <pre>{JSON.parse(e.signature).join("\n\n")}</pre>
      </details>
    {/each}
  </section>
</div>
