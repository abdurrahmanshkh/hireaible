<script lang="ts">
  import Desk from "../../../lib/Desk.svelte";
  let { data } = $props();
</script>

<Desk id={data.id} />
