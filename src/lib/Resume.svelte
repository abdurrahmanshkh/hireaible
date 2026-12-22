<script lang="ts">
  import type { Profile } from "./career";
  let { p }: { p: Profile } = $props();
</script>

<div class="resume">
  <h2>{p.name || "Add your name"}</h2>
  <p>Navi Mumbai{p.contact ? " · mira@example.com" : ""}</p>
  {#if p.summary}<p>{p.summary}</p>{/if}
  {#if p.skills}<h3>Skills</h3>
    <p>{p.skills}</p>{/if}
  {#snippet education()}{#if p.degree}<h3>Education</h3>
      <p>{p.degree}</p>{/if}{/snippet}
  {#if p.educationFirst}{@render education()}{/if}
  {#if p.experience}<h3>Experience</h3>
    <p>{p.experience}</p>{/if}
  {#if p.project}<h3>Projects</h3>
    <p>{p.project}</p>{/if}
  {#if !p.educationFirst}{@render education()}{/if}
  {#if p.credentials}<h3>Credentials</h3>
    <p>{p.credentials}</p>{/if}
  {#if p.languages}<h3>Languages</h3>
    <p>{p.languages}</p>{/if}
</div>

<style>
  .resume {
    padding: clamp(18px, 4vw, 42px);
    background: white;
    color: #182922;
    box-shadow: 0 3px 18px #102d2114;
    border-top: 5px solid #006657;
    overflow-wrap: anywhere;
    font:
      15px/1.5 Inter,
      sans-serif;
  }
  .resume h2 {
    font:
      600 34px/1.12 Source,
      serif;
    margin: 0 0 8px;
  }
  .resume h3 {
    font-size: 16px;
    font-weight: 700;
    color: #006657;
    border-bottom: 1px solid #bed1c9;
    margin: 21px 0 4px;
    break-after: avoid;
  }
  .resume p {
    color: #233b32;
    white-space: pre-line;
    margin: 6px 0;
    break-inside: avoid;
  }
  @page {
    size: A4;
    margin: 16mm;
  }
  @media print {
    :global(
      body:has(.printable) *:not(:has(.printable), .printable, .printable *)
    ) {
      display: none !important;
    }
    :global(body:has(.printable) *:has(.printable)) {
      display: block !important;
      width: auto !important;
      background: white !important;
      margin: 0 !important;
      padding: 0 !important;
      min-height: 0 !important;
    }
    .resume {
      padding: 0;
      box-shadow: none;
      font-size: 11pt;
    }
  }
</style>
