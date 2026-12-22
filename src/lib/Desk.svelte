<script lang="ts">
  import { network } from "./network.svelte";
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
  import Employer from "./Employer.svelte";
  import { submit as seedApplication } from "./career";
  import Career from "./Career.svelte";
  const tour = [
    [
      "Publish a batch",
      "Select ready rows and publish the 16 approved jobs. Repeat to check for duplicates.",
    ],
    [
      "Prepare an edition",
      "Open Build message, close Office Assistant and confirm 15 live links.",
    ],
    [
      "Compare evidence",
      "Review the selected resume and check the requirements for Accounts Assistant.",
    ],
    ["Try a skill", "Switch to Software and simulate Spring Boot and Docker."],
    [
      "Apply",
      "Choose availability, review the sample and consent to share it.",
    ],
    [
      "Review the receipt",
      "Start review and invite the applicant to interview.",
    ],
    ["Prepare for interview", "Read the employer decision and next action."],
  ];
  let tab = $state("");
  import { resolve, internal, managed } from "./jobs";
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
      const raw = sessionStorage.getItem(key);
      session = restore(raw);
      if (!raw && actor === "recruiter")
        seedApplication(session, internal.id, "Immediately", true);
      if (!raw && actor === "candidate") {
        session.saved = [internal.id, catalog[1].id];
        session.tracking[catalog[1].id] = "Applied";
      }
    } catch {
      temporary = true;
    }
    const role = roles.find((r) => r.toLowerCase() === actor);
    session.role = role ?? "Candidate";
    if (actor === "candidate") tab = "Resume Studio";
    if (new URL(location.href).searchParams.get("career") === "resume")
      tab = "Resume Studio";
    session.guided = actor === "tour";
    if (actor === "tour") {
      const value = new URL(location.href).searchParams.get("step");
      session.step =
        value && /^[1-7]$/.test(value) ? Number(value) : session.step;
      session.guided = true;
      const n = session.step;
      if (n <= 2) {
        session.role = "Curator";
        session.batch = true;
      }
      if (n === 3) tab = "Resume Studio";
      if (n === 4) tab = "Career lab";
      if (n === 6) {
        session.role = "Recruiter";
        session.workspace = "Ledger House";
      }
      if (n === 7) tab = "Applications";
    }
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
    session.guided = false;
    session.role = role;
    tab = "";
    filter = "All jobs";
    attempt = false;
  }
  function reset() {
    if (
      confirm(
        "Reset this tab? This clears drafts, saved jobs, applications, editions and tour progress.",
      )
    ) {
      session = fresh();
      draft = { ...notice, time: "" };
      reviewed = attempt = false;
      clear();
      try {
        sessionStorage.removeItem(key);
      } catch {
        temporary = true;
      }
      if (id || actor || location.search) location.assign("/");
    }
  }
  function clear() {
    tab = "";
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
    if (network.offline) return;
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
  <title
    >{current?.title ??
      (actor === "tour"
        ? "Guided hiring tour"
        : actor === "candidate"
          ? "Candidate resume studio"
          : actor === "recruiter"
            ? "Recruiter inbox"
            : actor === "curator"
              ? "Curator publishing desk"
              : "Jobs in Navi Mumbai")} | hireaible demo</title
  >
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
              active:
                !tab && filter !== "Saved" && session.role === "Candidate",
            }}
            onclick={() => {
              clear();
              changeRole("Candidate");
            }}
          >
            Find jobs
          </button>
          <button
            class={{ active: !tab && filter === "Saved" }}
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
    <div class="guide">
      {#if session.guided}
        <section aria-label="Guided tour">
          <strong>{session.step} / 7 · {tour[session.step - 1][0]}</strong>
          <p>{tour[session.step - 1][1]}</p>
          {#if session.step === 2 && !session.selected.length}<a
              data-sveltekit-reload
              href="/demo/tour/?step=1"
            >
              Publish roles first →
            </a>{/if}
          {#if session.step >= 6 && !session.applications[internal.id]}<a
              data-sveltekit-reload
              href="/demo/tour/?step=5"
            >
              Submit an application first →
            </a>{/if}
          <div>
            {#if session.step > 1}<a
                href={"/demo/tour/?step=" + (session.step - 1)}
                data-sveltekit-reload
              >
                Back
              </a>{/if}
            {#if session.step < 7}<a
                href={"/demo/tour/?step=" + (session.step + 1)}
                data-sveltekit-reload
              >
                Next chapter →
              </a>{/if}
            <button
              onclick={() => {
                session.guided = false;
                if (session.step === 7) session.step = 1;
              }}
            >
              {session.step === 7 ? "End tour" : "Skip tour"}
            </button>
          </div>
          <details>
            <summary>Explore features</summary>{#each tour as chapter, i}<a
                data-sveltekit-reload
                href={"/demo/tour/?step=" + (i + 1)}
              >
                {chapter[0]}
              </a>{/each}
          </details>
        </section>
      {:else}<a href="/demo/tour/" data-sveltekit-reload>
          {session.step > 1 ? "Resume tour" : "Explore features →"}
        </a>{/if}
    </div>
    {#if !ready}<p role="status">Opening local demo…</p>{/if}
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
          {:else if managed.some((j) => j.id === id)}<Hiring
              job={current}
              bind:session
            />
          {:else if current.time}<h2>Walk-in details</h2>
            {#if session.updated.includes(id)}<p>Updated reporting time</p>{/if}
            <p>{current.date} at {current.time} IST</p>
            <p>{current.venue}</p>
            <p>Documents required: check with the organizer.</p>
          {:else}<h2>Apply externally by {current.date}</h2>
            <p>This fictional opening has no live application link.</p>
            <div class="work">
              {#if !session.tracking[id]}<button
                  onclick={() => (session.tracking[id] = "Opened")}
                >
                  Preview external application
                </button>
              {:else if session.tracking[id] === "Opened"}<p>
                  Sample employer page opened locally. No application submitted.
                </p>
                <button onclick={() => (session.tracking[id] = "Applied")}>
                  I applied externally
                </button>
              {:else}<label>
                  Self-reported status<select bind:value={session.tracking[id]}>
                    <option>Applied</option><option>Interview</option><option>
                      Closed
                    </option>
                  </select>
                </label>{/if}
            </div>{/if}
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
              <button disabled={!ready || network.offline} class="primary">
                Publish in demo
              </button>
            </form>
          </div>{/if}{/if}
    {:else}
      {#if session.role === "Recruiter"}
        <Employer bind:session />{:else}
        <Career bind:session bind:tab />
        {#if session.guided && session.step === 5 && !tab}<h1>
            Accounts Assistant
          </h1>
          <Hiring bind:session />{:else if !tab}<div class="intro">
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
          {#if session.applications[internal.id]}<a
              class="back"
              href={"/jobs/" + internal.id + "/"}
            >
              My application · {session.applications[internal.id].events.at(-1)} →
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
                    {managed.some((v) => v.id === j.id)
                      ? "Apply here · "
                      : ""}{j.mode}{j.time
                      ? " · " + j.date + ", " + j.time + " IST"
                      : ""}
                  </p>
                </div>
                <ChevronRight size={19} />
              </a>{@render bookmark(j.id, j.title)}
            </div>
          {:else}<article>
              <h2>
                {filter === "Saved"
                  ? "No saved jobs match"
                  : "No openings match"}
              </h2>
              <button class="back" onclick={clear}>Show all jobs</button>
            </article>{/each}{/if}
      {/if}{/if}
  </main>
  <footer class="wrap">hireaible · Sample edition · 8 January 2027</footer>
</div>
