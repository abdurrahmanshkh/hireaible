<script lang="ts">
  import { network } from "./network.svelte";
  import {
    fixture,
    parse,
    review,
    categories,
    commit,
    csv,
    source,
    type Row,
  } from "./intake";
  import { type Session, resolve } from "./jobs";
  import { download } from "./messages";
  import Share from "./Share.svelte";
  let { session = $bindable() }: { session: Session } = $props();
  const original = fixture.map((f) => f.row);
  let imported = $state<Row[]>(),
    text = $state(""),
    message = $state(""),
    filter = $state("All"),
    cursor = $state(0),
    undo = $state<number[]>(),
    sharing = $state(false),
    local = $state<number[]>([]);
  let changes = $state<Record<number, Row>>({});
  function edit(e: SubmitEvent, i: number) {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    changes[i] = parse(JSON.stringify(Object.fromEntries(data)))[0];
    filter = "All";
    cursor = i;
    choose(chosen.filter((k) => k !== i));
    undo = undefined;
    message = "Row " + (i + 1) + " rechecked. Select it again after review.";
  }
  let rows = $derived((imported ?? original).map((r, i) => changes[i] ?? r)),
    results = $derived(review(rows, session)),
    chosen = $derived(imported ? local : session.chosen);
  let shown = $derived(
      results.filter((r) => filter === "All" || r.status === filter),
    ),
    focus = $derived(shown[cursor] ?? shown[0]);
  let target = $derived(focus?.target && resolve(session, focus.target.id)),
    prior = $derived(target && source(target));
  function count(status: string) {
    return results.filter((r) => status === "All" || r.status === status)
      .length;
  }
  function choose(ids: number[]) {
    undo = [...chosen];
    if (imported) local = ids;
    else session.chosen = ids;
  }
  function load(sample: boolean) {
    try {
      imported = sample ? undefined : parse(text);
      changes = {};
      local = [];
      undo = undefined;
      cursor = 0;
      filter = "All";
      message = "Loaded " + rows.length + " rows.";
    } catch (e) {
      message = e instanceof SyntaxError ? "Check JSON syntax." : String(e);
    }
  }
  function publish(intent: "Ready" | "Revision", ids: number[]) {
    if (
      !confirm(
        intent === "Ready"
          ? "Publish only ready sample jobs in this tab?"
          : "Approve the displayed changes?",
      )
    )
      return;
    const r = commit(session, rows, ids, intent);
    const added = r.live.filter((id) => !session.live.includes(id));
    session.live = r.live;
    session.updated = r.updated;
    session.selected = [...new Set([...session.selected, ...added])];
    message =
      r.count +
      (intent === "Ready" ? " created" : " revised") +
      " · " +
      r.skipped +
      " skipped · " +
      r.failed +
      " need review";
    filter = "All";
    cursor = 0;
  }
</script>

<div class="work">
  <div class="actions">
    <button onclick={() => (session.batch = false)}>Single notice</button>
    <button aria-pressed={!sharing} onclick={() => (sharing = false)}>
      Review batch
    </button>
    <button aria-pressed={sharing} onclick={() => (sharing = true)}>
      Build message ({session.selected.length})
    </button>
  </div>
  {#if sharing}<Share bind:session />
  {:else}
    <details>
      <summary>Import sample data or download a template</summary>
      <p>
        Paste CSV, a table, JSON or URL lines with labeled fields. Use fictional
        data only. Only exact approved sample records can go live. Pasted drafts
        clear on exit.
      </p>
      <textarea
        aria-label="Sample intake"
        bind:value={text}
        placeholder="ref,title,company,place,date,time,venue,pay,url"
      ></textarea>
      <div class="actions">
        <button onclick={() => load(false)}>Check paste</button><button
          onclick={() => load(true)}
        >
          Restore 25 rows
        </button><button onclick={() => download("sample.csv", csv(original))}>
          Sample CSV
        </button><button
          onclick={() =>
            download(
              "review.csv",
              csv(rows)
                .split("\n")
                .map(
                  (line, i) =>
                    line + "," + (i ? results[i - 1].status : "status"),
                )
                .join("\n"),
            )}
        >
          Export review
        </button>
      </div>
    </details>
    <div class="filters">
      {#each ["All", ...categories] as status}
        {#if count(status)}<button
            aria-pressed={filter === status}
            onclick={() => {
              filter = status;
              cursor = 0;
            }}
          >
            {status}
            {count(status)}
          </button>{/if}
      {/each}
    </div>
    <div class="actions">
      <button
        onclick={() =>
          choose(shown.filter((r) => r.status === "Ready").map((r) => r.i))}
      >
        Select ready
      </button>
      <button
        disabled={!undo}
        onclick={() => {
          if (undo) choose(undo);
        }}
      >
        Undo selection
      </button>
      <button
        class="primary"
        disabled={!chosen.length || network.offline}
        onclick={() => publish("Ready", chosen)}
      >
        Publish selected ({chosen.length})
      </button>
    </div>
    <p role="status">{message}</p>
    {#if focus}
      <div class="spread">
        <div class="queue">
          {#each shown as item, i}
            <div class={["line", { current: item === focus }]}>
              <label>
                <input
                  type="checkbox"
                  aria-label={"Select row " + (item.i + 1)}
                  checked={chosen.includes(item.i)}
                  onchange={() =>
                    choose(
                      chosen.includes(item.i)
                        ? chosen.filter((n) => n !== item.i)
                        : [...chosen, item.i],
                    )}
                />
              </label>
              <button
                aria-pressed={item === focus}
                onclick={() => (cursor = i)}
              >
                <strong>{item.i + 1}. {item.row.title || "Untitled"}</strong>
                <span>
                  {item.row.company || "Missing employer"} · {item.status}
                </span>
              </button>
            </div>
          {/each}
        </div>
        <section class="sheet">
          <p>
            {imported ? "Local paste" : fixture[focus.i].label} · Row {focus.i +
              1}
          </p>
          <h2>{focus.row.title}</h2>
          <p><strong>{focus.status}</strong> · {focus.reason}</p>

          {#key focus.row}
            <details>
              <summary>Edit this row</summary>
              <form onsubmit={(e) => edit(e, focus.i)}>
                {#each Object.entries(focus.row) as [key, value]}
                  <label>
                    {key}<input name={key} {value} maxlength="256" />
                  </label>
                {/each}
                <button>Recheck row</button>
              </form>
            </details>
          {/key}
          {#if changes[focus.i]}<button
              onclick={() => {
                delete changes[focus.i];
                message = "Restored original row.";
              }}
            >
              Undo row edit
            </button>{/if}
          <dl>
            {#each Object.entries(focus.row) as [key, value]}
              <dt>{key}</dt>
              <dd>
                {#if prior && prior[key as keyof Row] !== value}<del>
                    {prior[key as keyof Row] || "Empty"}
                  </del> →
                {/if}{value || "Missing"}
              </dd>
            {/each}
          </dl>
          {#if focus.status === "Revision"}<button
              class="primary"
              disabled={network.offline}
              onclick={() => publish("Revision", [focus.i])}
            >
              Approve revision
            </button>
          {:else if focus.status === "Ready"}<button
              disabled={network.offline}
              onclick={() => publish("Ready", [focus.i])}
            >
              Publish this row
            </button>
          {/if}
          <div class="actions">
            <button disabled={cursor <= 0} onclick={() => cursor--}>
              Previous
            </button><button
              disabled={cursor >= shown.length - 1}
              onclick={() => cursor++}
            >
              Next row
            </button>
          </div>
        </section>
      </div>{:else}<button
        onclick={() => {
          filter = "All";
          cursor = 0;
        }}
      >
        Show all rows
      </button>{/if}
  {/if}
</div>
