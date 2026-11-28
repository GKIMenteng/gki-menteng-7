<script setup>
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'Piano'">
      <rect x="5" y="12" width="38" height="25" rx="3" />
      <path d="M10 13v17m6-17v17m6-17v17m6-17v17m6-17v17m6-17v17M6 30h36" />
      <path d="M13 13v8m9-8v8m12-8v8" stroke-width="3" />
      <path d="M12 37v4m24-4v4" />
    </template>
    <template v-else-if="name === 'Keyboard'">
      <rect x="4" y="10" width="40" height="22" rx="3" />
      <rect x="8" y="14" width="10" height="5" rx="1" />
      <circle cx="35" cy="16.5" r="1.5" />
      <path d="M7 24h34M11 24v7m6-7v7m6-7v7m6-7v7m6-7v7m6-7v7M15 32l-3 8m24-8 3 8M12 40h27" />
    </template>
    <template v-else-if="name === 'Electone'">
      <rect x="7" y="7" width="34" height="11" rx="2" />
      <rect x="4" y="21" width="40" height="11" rx="2" />
      <path d="M9 8v7m6-7v7m6-7v7m6-7v7m6-7v7m6-7v7M8 22v7m6-7v7m6-7v7m6-7v7m6-7v7m6-7v7M9 32l-2 9m32-9 2 9M7 41h34" />
    </template>
    <template v-else-if="name === 'Drum'">
      <circle cx="25" cy="29" r="11" />
      <circle cx="25" cy="29" r="4" />
      <path d="M7 20h12l2 8H8l-1-8Zm15-10h12l2 8H23l-1-8ZM5 10h15M29 6h15M12 20v-5m20-7v-4m-2 24 7 8m-23-8-7 8" />
      <path d="M6 8h14m8-4h16" />
    </template>
    <template v-else-if="name === 'Electric Bass'">
      <path d="m30 19 9-9-3-3 5-5 5 5-5 5-3-3-9 9c2 3 2 7-1 10-2 2-5 3-8 2l-5 5-8-8 5-5c-1-3 0-6 2-8 3-3 7-3 11-1Z" />
      <path d="m28 20 8-8m-7 10 8-8m-10 6 8-8m-12 11 7 7m-5-9 7 7m-10-5 7 7M42 2l2 2m-5 2 2 2" />
      <circle cx="17" cy="29" r="1" />
    </template>
    <template v-else-if="name === 'Electric Guitar'">
      <path d="m29 20 10-10-3-3 5-5 5 5-5 5-3-3-10 10c2 3 2 7-1 10-2 2-5 3-8 2l-5 5-8-8 5-5c-1-3 0-6 2-8 3-3 7-3 11-1Z" />
      <path d="m28 20 8-8m-7 10 8-8m-10 6 8-8m-10 10 8-8m-12 13 7 7m-5-9 7 7m-10-5 7 7M10 25l4 4m-1-8 4 4" />
      <circle cx="18" cy="30" r="1" />
      <circle cx="22" cy="26" r="1" />
    </template>
    <template v-else-if="name === 'Acoustic Guitar'">
      <path d="m29 20 10-10-3-3 5-5 5 5-5 5-3-3-10 10c2 3 2 7-1 10-2 2-5 3-8 2l-5 5-8-8 5-5c-1-3 0-6 2-8 3-3 7-3 11-1Z" />
      <path d="m28 20 8-8m-7 10 8-8m-10 6 8-8m-10 10 8-8m-12 13 7 7m-5-9 7 7m-10-5 7 7" />
      <circle cx="17" cy="29" r="3" />
      <circle cx="17" cy="29" r="1" />
    </template>
    <template v-else-if="name === 'Violin'">
      <path d="M20 6h8v9c4 2 6 5 4 8 5 4 5 9 1 13-3 3-8 2-11-1-3-3-3-7 0-11-3-3-2-7 2-9V6Z" />
      <path d="M24 7v29m-3-16h6m-6 6h6M12 5l24 38M9 8l2-2m25 35 2-2" />
    </template>
    <template v-else>
      <path d="M24 6v28m-9-19 18 10m0-10L15 25m9-19a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-8 25a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm16 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </template>
  </svg>
</template>
