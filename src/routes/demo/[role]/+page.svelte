<script lang="ts">
  import Desk from "../../../lib/Desk.svelte";
  let { data } = $props();
</script>

{#key data.role}<Desk actor={data.role} />{/key}
