<script setup lang="ts">
import ContextMenuItem from './ContextMenuItem.vue'
const checked = defineModel<boolean>()
</script>
<template>
  <ContextMenuItem kind="checkbox" :checked="checked" @change="checked = $event"
    ><slot
  /></ContextMenuItem>
</template>
