<script setup lang="ts">
import { ref, provide, useTemplateRef, onMounted, onBeforeUnmount, watch } from 'vue'
import { fitAxis } from '../position'
import { levelKey, type Session, type Theme } from '../types'
const props = defineProps<{
  session: Session
  anchor?: HTMLElement
  theme?: Theme
  keyboard?: boolean
  customClass?: string
}>()
const emit = defineEmits<{ back: [] }>()
const panel = useTemplateRef('panel')
const active = ref('')
const keyboardMode = props.session.keyboardMode
let timer: ReturnType<typeof setTimeout>
function cancel() {
  clearTimeout(timer)
}
function select(id: string, delay = 0, trigger?: HTMLButtonElement | null) {
  cancel()
  function applySelection() {
    // Move focus before replacing a keyboard-focused child menu.
    if (
      active.value &&
      active.value !== id &&
      trigger?.isConnected &&
      !panel.value?.contains(document.activeElement)
    ) {
      const target = trigger.disabled ? panel.value : trigger
      target?.focus({ preventScroll: true })
    }
    active.value = id
  }
  if (delay) timer = setTimeout(applySelection, delay)
  else applySelection()
}
provide(levelKey, { active, select, cancel, session: props.session })
function position() {
  const el = panel.value!
  const { offsetWidth: w, offsetHeight: h } = el
  const a = props.anchor?.getBoundingClientRect()
  const parent = props.anchor?.closest('.vcm')?.getBoundingClientRect()
  const overlap = 10
  const x = parent ? parent.right - overlap : props.session.x
  const reverse = parent ? parent.left + overlap - w : x - w
  const y = a ? a.top - 3 : props.session.y
  el.style.left = fitAxis(x, reverse, w, innerWidth) + 'px'
  el.style.top = fitAxis(y, a ? -1 : y - h, h, innerHeight) + 'px'
}
function buttons() {
  return Array.from(panel.value!.querySelectorAll<HTMLButtonElement>('button.vcm-item:enabled'))
}
function key(e: KeyboardEvent) {
  keyboardMode.value = true
  const list = buttons()
  const i = list.indexOf(document.activeElement as HTMLButtonElement)
  const row = list[i]
  switch (e.key) {
    case 'Tab':
      props.session.close()
      return
    case 'Escape':
    case 'ArrowLeft':
      if (props.anchor) emit('back')
      else if (e.key === 'Escape') props.session.close()
      break
    case 'ArrowRight':
      if (row?.hasAttribute('aria-haspopup')) row.click()
      break
    case 'Enter':
    case ' ':
      row?.click()
      break
    case 'Home':
    case 'End':
    case 'ArrowDown':
    case 'ArrowUp': {
      select('')
      const n =
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? list.length - 1
            : e.key === 'ArrowDown'
              ? i + 1
              : i < 0
                ? -1
                : i - 1
      list[(n + list.length) % list.length]?.focus()
      break
    }
    default:
      return
  }
  e.preventDefault()
  e.stopPropagation()
}
watch(
  () => props.keyboard,
  (enabled) => {
    if (enabled) buttons()[0]?.focus()
  },
)
let observer: ResizeObserver
onMounted(() => {
  const el = panel.value!
  props.session.panels.add(el)
  position()
  observer = new ResizeObserver(position)
  observer.observe(el)
  if (!props.anchor || props.keyboard) (buttons()[0] ?? el).focus({ preventScroll: true })
})
onBeforeUnmount(() => {
  cancel()
  observer?.disconnect()
  props.session.panels.delete(panel.value!)
})
</script>
<template>
  <Teleport to="body">
    <div
      ref="panel"
      role="menu"
      tabindex="-1"
      class="vcm"
      :class="customClass ?? session.options.customClass"
      :data-submenu="anchor ? true : undefined"
      :data-theme="theme ?? session.options.theme ?? 'auto'"
      :data-keyboard="keyboardMode"
      @pointermove="keyboardMode = false"
      @pointerdown="keyboardMode = false"
      @keydown="key"
      @scroll.self="select('')"
      @contextmenu.prevent
      @click.stop
    >
      <slot />
    </div>
  </Teleport>
</template>
