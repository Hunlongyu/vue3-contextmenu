<script setup lang="ts">
import { unref, isRef, inject } from 'vue'
import type { MenuItem } from '../types'
import { levelKey } from '../types'
import ContextMenuItem from './ContextMenuItem.vue'
import ContextMenuSeparator from './ContextMenuSeparator.vue'
import ContextMenuGroup from './ContextMenuGroup.vue'
import ContextMenuToolbar from './ContextMenuToolbar.vue'
defineProps<{ items: MenuItem[] }>()
const { session } = inject(levelKey)!
function change(item: MenuItem, value: boolean) {
  // Deep reactive arrays unwrap refs. Assign through the proxy to update the original ref.
  if (isRef(item.model)) item.model.value = item.value ?? ''
  else if (item.model !== undefined) item.model = item.value ?? ''
  else if (isRef(item.checked)) item.checked.value = value
  else item.checked = value
}
</script>
<template>
  <template v-for="(item, i) in items" :key="i">
    <ContextMenuSeparator v-if="item.type === 'separator'" />
    <ContextMenuToolbar v-else-if="item.type === 'toolbar'"
      ><MenuItems :items="item.children ?? []"
    /></ContextMenuToolbar>
    <ContextMenuGroup v-else-if="item.type === 'group'" :label="item.label"
      ><MenuItems :items="item.children ?? []"
    /></ContextMenuGroup>
    <ContextMenuItem
      v-else
      :label="item.label"
      :icon="item.icon"
      :shortcut="item.shortcut"
      :disabled="item.disabled"
      :divider="item.divider"
      :danger="item.danger"
      :kind="item.type === 'checkbox' || item.type === 'radio' ? item.type : undefined"
      :checked="item.model !== undefined ? unref(item.model) === item.value : unref(item.checked)"
      @change="change(item, $event)"
      @click="item.onClick?.(session.options, $event)"
    >
      <template v-if="item.children" #submenu><MenuItems :items="item.children" /></template>
    </ContextMenuItem>
  </template>
</template>
