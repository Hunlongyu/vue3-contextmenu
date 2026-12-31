<script setup lang="ts">
defineProps<{ label?: string }>()
</script>
<template>
  <div role="group" :aria-label="label">
    <div v-if="label" class="vcm-title">{{ label }}</div>
    <slot />
  </div>
</template>
