<template>
  <svg class="wall" viewBox="0 0 1500 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="silk" x1="0" x2="0.92" y1="0" y2="0.7">
        <stop stop-color="#97f5ff" />
        <stop offset=".18" stop-color="#329dff" />
        <stop offset=".4" stop-color="#0726b7" />
        <stop offset=".59" stop-color="#041579" />
        <stop offset=".84" stop-color="#0871ff" />
        <stop offset="1" stop-color="#99f6ff" />
      </linearGradient>
      <linearGradient id="sky" x2=".25" y2="1">
        <stop stop-color="#effaff" />
        <stop offset=".5" stop-color="#bde2ff" />
        <stop offset="1" stop-color="#70adff" />
      </linearGradient>
      <linearGradient id="fold" x2=".12" y2="1">
        <stop stop-color="#a9faff" />
        <stop offset=".05" stop-color="#51cfff" />
        <stop offset=".3" stop-color="#007aff" />
        <stop offset=".72" stop-color="#0726b5" />
        <stop offset="1" stop-color="#031568" />
      </linearGradient>
    </defs>
    <rect width="1500" height="900" fill="url(#sky)" />
    <g stroke="#96deff" stroke-width="1.4">
      <path
        v-for="n in 6"
        :key="n"
        :transform="'translate(' + -n * 28 + ' ' + n * 23 + ')'"
        d="M440 970C740 730 520 40 1020 108S910 429 1301 524L1500 940Z"
        fill="url(#silk)"
      />
      <path
        v-for="n in 6"
        :key="'b' + n"
        :transform="'translate(' + -n * 26 + ' ' + n * 36 + ')'"
        d="M530 980C715 780 936 200 1290 245S1130 700 1610 772L1640 1230Z"
        fill="url(#fold)"
      />
      <path
        v-for="n in 5"
        :key="'c' + n"
        :transform="'translate(' + n * 34 + ' ' + n * 36 + ')'"
        d="M160 1030C490 860 70 200 460 290S730 960 1150 940Z"
        fill="url(#silk)"
      />
      <path
        v-for="n in 6"
        :key="'d' + n"
        :transform="'translate(0 ' + n * 27 + ')'"
        d="M-80 795C319 467 602 914 922 662S1395 473 1630 750V1060H-80Z"
        fill="url(#fold)"
      />
    </g>
  </svg>
</template>
