<svg aria-hidden="true" viewBox="0 0 500 146" fill="none" class="bridge">
  <circle cx="367" cy="65" r="37" fill="#efac66" />
  <path
    d="M4 119h50v-11h17v-8h13v-18h12v24h15V68h20v37h14V87h25v22h13V80h9v22h119v-9h18V78h12v25h39V84h18V59h13v38h9V48h23v45h9V69h15v34h9V88h9v31Z"
    fill="currentColor"
    opacity=".19"
  />
  <g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    {#each [227, 295] as x}
      {#each [0, 1, 2, 3, 4, 5] as n}
        <path
          d={`M${x} ${16 + n * 11} L${x - 100 + n * 13} 102 M${x} ${16 + n * 11} L${x + 100 - n * 13} 102`}
          opacity=".65"
        />
      {/each}
      <path d={`M${x - 5} 119 L${x} 11 L${x + 5} 119`} stroke-width="3" />
    {/each}
    <path
      d="M48 113Q120 101 180 103H405L480 111M76 119H492M145 106V119M377 104V119M103 109V119M422 106V119"
      stroke-width="3"
    />
    <path
      d="M118 126h102m11 0h122m10 0h98m-288 7h94m15 0h125m-202 7h98m13 0h54M141 34q6-2 10 4 2-6 9-7m-47 22q5-2 9 3 2-5 8-6m271-28q6-2 9 3 3-6 9-6"
      stroke-width="2"
    />
  </g>
</svg>
