<template>
  <svg viewBox="0 0 400 250" aria-hidden="true" class="workbench" fill="none"
    stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="1" fill="currentColor" stroke="none"/>
      </pattern>
      <g id="drive">
        <path fill="var(--sheet)" d="M0 0l55-26 64 30v20L64 50 0 20Z"/>
        <path fill="var(--shade)" d="M64 30l55-26v20L64 50Z"/>
        <path d="M0 0l64 30M8 11l26 12"/>
        <path stroke-width="3" d="M49 30l1 .5m6 2.5 1 .5"/>
      </g>
      <g id="book">
        <path fill="var(--sheet)" d="M0 0l80-38 90 42-80 39Z"/>
        <path fill="var(--shade)" d="M90 43l80-39v14L90 57Z"/>
        <path fill="var(--sheet)" d="M0 0l90 43v14L0 14Z"/>
        <path d="M7 10l75 36M97 46l66-32M74 47v13l-6-7-6 1V41" />
      </g>
    </defs>
    <rect width="400" height="250" fill="url(#dots)" stroke="none" opacity=".27"/>
    <path d="M29 168l119 56 96-45m-48 48 169-81M28 130l167-79 177 83" opacity=".4" stroke-dasharray="4 5"/>
    <path d="M164 171l72 34q9 4 18 0l72-34q10-5 0-10l-20-10M179 185l31 15" stroke-width="2.5"/>
    <ellipse cx="245" cy="207" rx="6" ry="3" fill="var(--sheet)"/>
    <use href="#drive" x="237" y="113"/>
    <use href="#drive" x="237" y="87"/>
    <use href="#drive" x="237" y="61"/>
    <path d="M284 58l9 4 13-6m-20 12 12 5" stroke-width="3"/>
    <use href="#book" x="53" y="149"/>
    <use href="#book" x="61" y="130"/>
    <path fill="var(--shade)" d="M91 113l9-86 11-5 105 49-9 87-11 5Z"/>
    <path fill="var(--sheet)" d="M91 113l9-86 105 49-9 87Z"/>
    <path d="M205 76l11-5M98 44l105 49M110 40l1 .5m6 2.5 1 .5m6 2.5 1 .5" stroke-width="2.5"/>
    <path d="M114 68l10 14-12 4m18 8 18 9" stroke-width="4"/>
    <path d="M108 100l27 13m6 3 19 9m6 3 15 7" stroke-width="2"/>
    <path d="M55 69v14m-7-7h14m183-52v12m-6-6h12m111 157v14m-7-7h14"/>
  </svg>
</template>
