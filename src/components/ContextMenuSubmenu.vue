<script setup lang="ts">
import ContextMenuItem from './ContextMenuItem.vue'
defineProps<{ label?: string }>()
</script>
<template>
  <ContextMenuItem
    ><slot name="label">{{ label }}</slot
    ><template v-if="$slots.icon" #icon><slot name="icon" /></template
    ><template #submenu><slot /></template
  ></ContextMenuItem>
</template>
