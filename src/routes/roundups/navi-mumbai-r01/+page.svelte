<script lang="ts">
  import { onMount } from "svelte";
  import { fresh, restore, resolve, link } from "../../../lib/jobs";
  import "../../../lib/style.css";
  import { collection } from "../../../lib/messages";
  let session = $state(fresh()),
    ids = $state<string[]>([]);
  onMount(() => {
    try {
      session = restore(sessionStorage.getItem("hireaible:demo:1"));
    } catch {}
    ids = collection(new URL(location.href).searchParams.get("jobs") ?? "");
  });
</script>

<svelte:head><title>Navi Mumbai roundup | hireaible demo</title></svelte:head>
<div class="shell" data-theme={session.theme}>
  <main class="wrap">
    <a href="/" class="back">← Browse jobs</a>
    <h1>Navi Mumbai roundup</h1>
    <p>Fictional demo · New visitors see original sample details.</p>
    {#each ids.map((id) => resolve(session, id)!) as j}
      <div class="row">
        <a href={link(j)}>
          <div>
            <h2>{j.title}</h2>
            <p>{j.company} · {j.place}</p>
            <p>
              {session.closed.includes(j.id)
                ? "Closed"
                : (session.updated.includes(j.id) ? "Updated · " : "") +
                  j.date +
                  (j.time ? " · " + j.time + " IST" : "")}
            </p>
          </div>
        </a>
      </div>
    {:else}<p>No sample jobs selected.</p>{/each}
  </main>
</div>
