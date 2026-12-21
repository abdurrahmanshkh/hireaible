<script lang="ts">
  import { onMount, tick } from "svelte";
  import Search from "@lucide/svelte/icons/search";
  import MapPin from "@lucide/svelte/icons/map-pin";
  import Bookmark from "@lucide/svelte/icons/bookmark";
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import Sun from "@lucide/svelte/icons/sun";
  import Moon from "@lucide/svelte/icons/moon";
  import Monitor from "@lucide/svelte/icons/monitor";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import Check from "@lucide/svelte/icons/check";
  import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
  import {
    fresh,
    restore,
    listings,
    roles,
    fields,
    notice,
    catalog,
    validate,
    publish,
    type Draft,
    type Session,
  } from "./jobs";
  import Bridge from "./Bridge.svelte";
  import "./style.css";
  import "./work.css";
  import Batch from "./Batch.svelte";
  import Hiring from "./Hiring.svelte";
  import { resolve, internal } from "./jobs";
  let { id = "", actor = "" }: { id?: string; actor?: string } = $props();
  function initial() {
    return roles.find((r) => r.toLowerCase() === actor) ?? "Candidate";
  }
  let session = $state<Session>({ ...fresh(), role: initial() }),
    ready = $state(false),
    temporary = $state(false);
  const key = "hireaible:demo:1";
  let query = $state(""),
    place = $state(""),
    filter = $state("All jobs"),
    searched = $state(""),
    where = $state("");
  let current = $derived(resolve(session, id));
  let draft = $state<Draft>({ ...notice, time: "" }),
    reviewed = $state(false),
    attempt = $state(false);
  let errors = $derived(validate(draft)),
    summary = $state<HTMLDivElement>();
  let labels = {
    title: "Job title",
    company: "Employer",
    place: "Locality",
    date: "Date",
    venue: "Venue",
    time: "Reporting time (IST)",
  };
  let visible = $derived(
    listings(session).filter(
      (j) =>
        (filter === "All jobs" ||
          (filter === "Saved"
            ? session.saved.includes(j.id)
            : j.mode === filter)) &&
        (!where || j.place === where) &&
        searched
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .every((term) =>
            [j.title, j.company, j.requirement, j.place, j.mode]
              .join(" ")
              .toLowerCase()
              .includes(term),
          ),
    ),
  );
  onMount(() => {
    try {
      session = restore(sessionStorage.getItem(key));
    } catch {
      temporary = true;
    }
    const role = roles.find((r) => r.toLowerCase() === actor);
    session.role = role ?? "Candidate";
    ready = true;
  });
  $effect(() => {
    if (ready) {
      const raw = JSON.stringify(session);
      try {
        sessionStorage.setItem(key, raw);
      } catch {
        temporary = true;
      }
    }
  });
  function changeRole(role: Session["role"]) {
    session.role = role;
    filter = "All jobs";
    attempt = false;
  }
  function reset() {
    if (confirm("Clear saved jobs and published changes in this demo?")) {
      session = fresh();
      draft = { ...notice, time: "" };
      reviewed = attempt = false;
      clear();
      try {
        sessionStorage.removeItem(key);
      } catch {
        temporary = true;
      }
      if (id || actor) location.assign("/");
    }
  }
  function clear() {
    query = searched = where = place = "";
    filter = "All jobs";
  }
  function save(job: string) {
    session.saved = session.saved.includes(job)
      ? session.saved.filter((i) => i !== job)
      : [...session.saved, job];
  }
  async function submit(e: SubmitEvent) {
    e.preventDefault();
    attempt = true;
    if (errors.length || !reviewed) {
      await tick();
      summary?.focus();
      return;
    }
    session = publish(session, draft, reviewed);
    await tick();
    document.getElementById("published")?.focus();
  }
</script>

<svelte:head>
  <title>{current?.title ?? "Jobs in Navi Mumbai"} | hireaible demo</title>
</svelte:head>
{#snippet bookmark(job: string, title: string)}
  <button
    class="icon"
    aria-label={"Save " + title}
    aria-pressed={session.saved.includes(job)}
    onclick={() => save(job)}
  >
    <Bookmark
      size={20}
      fill={session.saved.includes(job) ? "currentColor" : "none"}
    />
  </button>
{/snippet}
<div class="shell" data-theme={session.theme}>
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <div class="wrap bar">
      <a class="brand" href="/">
        <img src="/mark.svg" alt="" width="34" height="34" />hireaible
      </a>
      {#if !id}
        <nav aria-label="Main">
          <button
            class={{
              active: filter !== "Saved" && session.role === "Candidate",
            }}
            onclick={() => {
              clear();
              changeRole("Candidate");
            }}
          >
            Find jobs
          </button>
          <button
            class={{ active: filter === "Saved" }}
            onclick={() => {
              clear();
              session.role = "Candidate";
              filter = "Saved";
            }}
          >
            Saved ({session.saved.length})
          </button>
        </nav>
      {/if}
      <button
        class="icon theme"
        title={"Theme: " + session.theme}
        aria-label={"Theme: " + session.theme}
        onclick={() =>
          (session.theme =
            session.theme === "System"
              ? "Dark"
              : session.theme === "Dark"
                ? "Light"
                : "System")}
      >
        {#if session.theme === "Dark"}<Moon
          />{:else if session.theme === "Light"}<Sun />{:else}<Monitor />{/if}
      </button>
      {#if !id}<label class="select">
          <select
            aria-label="Demo role"
            value={session.role}
            onchange={(e) =>
              changeRole(e.currentTarget.value as Session["role"])}
          >
            {#each roles as role}<option>{role}</option>{/each}
          </select><ChevronDown size={16} />
        </label>{/if}
    </div>
  </header>
  <div role="region" aria-label="Demo controls" class="strip">
    <div class="wrap bar">
      <span>Demo · Fictional data · Nothing is sent</span><button
        onclick={reset}
        aria-label="Reset demo"
      >
        <RotateCcw size={15} /><span>Reset</span>
      </button>
    </div>
  </div>
  <main class="wrap" id="main">
    {#if temporary}<p role="status">
        Temporary session. Refreshing clears changes.
      </p>{/if}
    {#if id}
      <a class="back" href="/"><ArrowLeft size={18} /> Browse jobs</a>
      {#if current}
        <article>
          <h1>{current.title}</h1>
          <p>{current.company} · {current.place}, Navi Mumbai</p>
          <p>{current.mode} · {current.pay}</p>
          <h2>About the role</h2>
          <p>{current.description}</p>
          <h2>Requirements</h2>
          <p>{current.requirement}</p>
          {#if session.closed.includes(id)}<h2>Closed</h2>
            <a class="back" href="/">Browse live alternatives</a>
          {:else if id === internal.id}<Hiring bind:session />
          {:else if current.time}<h2>Walk-in details</h2>
            {#if session.updated.includes(id)}<p>Updated reporting time</p>{/if}
            <p>{current.date} at {current.time} IST</p>
            <p>{current.venue}</p>
            <p>Documents required: check with the organizer.</p>
          {:else}<h2>Apply externally by {current.date}</h2>
            <p>This fictional opening has no live application link.</p>{/if}
          <p class="muted">
            Contact permissions unknown · Sample employer notice · Checked 8 Jan
            2027
          </p>
          <button class="primary" onclick={() => save(id)}>
            {session.saved.includes(id) ? "Remove from saved" : "Save job"}
          </button>
        </article>
      {:else}<h1>Opening unavailable</h1>{/if}
    {:else if session.role === "Curator"}
      <h1>Publishing desk</h1>
      {#if session.batch}<Batch bind:session />{:else}
        <button class="back" onclick={() => (session.batch = true)}>
          Review 25 rows →
        </button>
        {#if session.published || session.live.includes(notice.id)}
          <article>
            <h2 id="published" tabindex="-1">
              <Check /> Published in this demo
            </h2>
            <a class="back" href={"/jobs/" + notice.id + "/"}>
              {notice.title}
              <ArrowUpRight />
            </a>
            <p>
              One opening added to this tab. Shared links show the original
              fictional example.
            </p>
          </article>
        {:else}
          <div class="review">
            <aside>
              <h2>Employer notice</h2>
              <p>Harbour Logistics is hiring a Warehouse Associate in Vashi.</p>
              <p>Walk in on 12 Jan 2027 at 09:30 IST.</p>
              <p>Hall B, Harbour Training Centre, Vashi</p>
              <p>₹22,000 / month · Class 12 · Freshers welcome</p>
              <p>
                Check inbound deliveries, label stock and help the dispatch team
                prepare orders.
              </p>
              <p class="muted">Fictional source · Checked 8 Jan 2027</p>
            </aside>
            <form onsubmit={submit} autocomplete="off">
              <h2>Review walk-in</h2>
              <p>
                Fill the missing time and compare each detail with the notice.
                Use sample data only.
              </p>
              {#if attempt && (errors.length || !reviewed)}
                <div
                  class="error"
                  tabindex="-1"
                  role="alert"
                  bind:this={summary}
                >
                  Check before publishing
                  {#each errors as k}<a href={"#" + k}>{labels[k]}</a>{/each}
                  {#if !reviewed}<a href="#approved">Confirm review</a>{/if}
                </div>{/if}
              {#each fields as k}
                <label class="field" for={k}>{labels[k]}</label>
                <input
                  id={k}
                  bind:value={draft[k]}
                  placeholder={k === "time" ? "HH:MM" : ""}
                  oninput={() => (reviewed = false)}
                  aria-invalid={attempt && errors.includes(k)}
                  aria-describedby={attempt && errors.includes(k)
                    ? k + "-err"
                    : undefined}
                />
                {#if attempt && errors.includes(k)}<span
                    class="error"
                    id={k + "-err"}
                  >
                    Enter {notice[k]} as shown in the notice.
                  </span>{/if}
              {/each}
              <label class="confirm">
                <input type="checkbox" id="approved" bind:checked={reviewed} />I
                checked the details against the notice
              </label>
              <button disabled={!ready} class="primary">Publish in demo</button>
            </form>
          </div>{/if}{/if}
    {:else}
      {#if session.role === "Recruiter"}
        <h1>Ledger House</h1>
        <p>Recruiter preview · Review your published opening</p>
        <a class="back" href={"/jobs/" + catalog[0].id + "/"}>
          Accounts Assistant <ArrowUpRight />
        </a>
        <Hiring bind:session />{:else}
        <div class="intro">
          <h1>Jobs in <em>Navi Mumbai</em></h1>
          <Bridge />
        </div>
        <form
          class="search"
          role="search"
          onsubmit={(e) => {
            e.preventDefault();
            searched = query;
            where = place;
          }}
        >
          <label>
            <Search /><input
              type="search"
              aria-label="Role, skill or company"
              placeholder="Role, skill or company"
              bind:value={query}
            />
          </label>
          <label>
            <MapPin /><select aria-label="Location" bind:value={place}>
              <option value="">
                All locations
              </option>{#each [...new Set(catalog.map((j) => j.place))] as loc}<option>
                  {loc}
                </option>{/each}
            </select><ChevronDown size={17} />
          </label>
          <button class="primary">Search</button>
        </form>
        <div class="filters">
          {#each ["All jobs", "Walk-in", "Internship", "Hybrid"] as f}<button
              aria-pressed={filter === f}
              onclick={() => (filter = f)}
            >
              {f}
            </button>{/each}
        </div>
        {#if session.application}<a
            class="back"
            href={"/jobs/" + internal.id + "/"}
          >
            My application · {session.application.events.at(-1)} →
          </a>{/if}
        <div class="results">
          <h2 aria-live="polite">
            {visible.length}
            {filter === "Saved" ? "saved " : ""}{visible.length === 1
              ? "opening"
              : "openings"}
          </h2>
          <span>Checked 8 Jan 2027</span>
        </div>
        {#each visible as j (j.id)}
          <div class="row">
            <a href={"/jobs/" + j.id + "/"}>
              <span class={"logo c" + j.color} aria-hidden="true">
                {j.company
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <div>
                <h3>{j.title}</h3>
                <p>{j.company} · {j.place}</p>
              </div>
              <div class="facts">
                <strong>{j.pay}</strong>
                <p>
                  {j.id === internal.id ? "Apply here · " : ""}{j.mode}{j.time
                    ? " · " + j.date + ", " + j.time + " IST"
                    : ""}
                </p>
              </div>
              <ChevronRight size={19} />
            </a>{@render bookmark(j.id, j.title)}
          </div>
        {:else}<article>
            <h2>
              {filter === "Saved" ? "No saved jobs match" : "No openings match"}
            </h2>
            <button class="back" onclick={clear}>Show all jobs</button>
          </article>{/each}
      {/if}{/if}
  </main>
  <footer class="wrap">hireaible · Sample edition · 8 January 2027</footer>
</div>
