<script setup lang="ts">
import ContextMenuItem from './ContextMenuItem.vue'
defineProps<{ value: string }>()
const model = defineModel<string>()
</script>
<template>
  <ContextMenuItem kind="radio" :checked="model === value" @change="model = value"
    ><slot
  /></ContextMenuItem>
</template>
