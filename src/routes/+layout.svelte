<script lang="ts">
  import { onMount } from "svelte";
  import { monitor, network } from "../lib/network.svelte";
  let { children } = $props();
  onMount(monitor);
</script>

{#if network.offline}<div class="banner" role="alert">
    You’re offline. Keep this tab open and reconnect to publish or apply.
    Nothing is queued.
  </div>{/if}
{#if network.waiting}<div class="banner" role="status">
    Update available. Finish your edits and close all hireaible tabs to update.
  </div>{/if}
{@render children()}

<style>
  .banner {
    padding: 12px 4%;
    background: #153c33;
    color: white;
    font: 16px/1.5 system-ui;
  }
</style>
