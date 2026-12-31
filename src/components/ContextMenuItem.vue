<script setup lang="ts">
import { inject, useId, useTemplateRef, ref, type Component } from 'vue'
import { levelKey, type Payload, type Theme } from '../types'
import MenuPanel from './MenuPanel.vue'
import ContextMenuSeparator from './ContextMenuSeparator.vue'
const props = defineProps<{
  label?: string
  icon?: Component
  disabled?: boolean
  divider?: boolean
  danger?: boolean
  shortcut?: string
  kind?: 'checkbox' | 'radio'
  checked?: boolean
}>()
const emit = defineEmits<{
  click: [event: MouseEvent]
  itemClickHandle: [data: Payload]
  change: [value: boolean]
}>()
const slots = defineSlots<{ default?(): unknown; icon?(): unknown; submenu?(): unknown }>()
const { active, select, cancel, session } = inject(levelKey)!
const id = useId()
const button = useTemplateRef('button')
const keyboard = ref(false)
function hover() {
  keyboard.value = false
  select(slots.submenu && !props.disabled ? id : '', 120, button.value)
}
function click(e: MouseEvent) {
  if (props.disabled) return
  if (slots.submenu) {
    keyboard.value = true
    select(id)
    return
  }
  if (props.kind) emit('change', props.kind === 'radio' || !props.checked)

  emit('itemClickHandle', session.options)
  emit('click', e)
  session.close()
}
function back() {
  select('')
  button.value?.focus()
}
</script>
<template>
  <button
    ref="button"
    type="button"
    tabindex="-1"
    class="vcm-item"
    :class="{ 'vcm-danger': danger }"
    :role="kind ? 'menuitem' + kind : 'menuitem'"
    :aria-checked="kind ? !!checked : undefined"
    :disabled="disabled"
    :aria-haspopup="slots.submenu ? 'menu' : undefined"
    :aria-expanded="slots.submenu ? active === id : undefined"
    @pointerenter="hover"
    @pointerleave="cancel"
    @click="click"
  >
    <span class="vcm-icon"
      ><template v-if="checked">{{ kind === 'radio' ? '●' : '✓' }}</template
      ><slot v-else name="icon"><component :is="icon" v-if="icon" /></slot
    ></span>
    <span class="vcm-label"
      ><slot>{{ label }}</slot></span
    >
    <span v-if="shortcut" class="vcm-shortcut">{{ shortcut }}</span>
    <svg v-if="slots.submenu" width="12" height="12" viewBox="0 0 12 12">
      <path d="m4 2 4 4-4 4" stroke="currentColor" fill="none" stroke-linecap="round" />
    </svg>
  </button>
  <MenuPanel
    v-if="slots.submenu && active === id && button"
    :anchor="button"
    :session="session"
    :keyboard="keyboard"
    :theme="button.closest('.vcm')?.getAttribute('data-theme') as Theme"
    @back="back"
    ><slot name="submenu"
  /></MenuPanel>
  <ContextMenuSeparator v-if="divider" />
</template>
