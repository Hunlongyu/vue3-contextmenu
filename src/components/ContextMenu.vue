<script setup lang="ts">
import { shallowRef, watch, onBeforeUnmount, getCurrentInstance, nextTick } from 'vue'
import { manager, roots } from '../manager'
import type { Session, Theme } from '../types'
import MenuPanel from './MenuPanel.vue'
const props = defineProps<{
  name?: string
  theme?: Theme
  customClass?: string
  cutomClass?: string
}>()
const app = getCurrentInstance()!.appContext.app
const m = manager(app)
const current = shallowRef<Session | null>(null)
nextTick(() => {
  if (typeof Element !== 'undefined' && app._container instanceof Element)
    roots.set(app._container, m)
})
watch(
  () => props.name ?? '',
  (name, _, cleanup) => {
    const show = (s: Session | null) => {
      current.value = s
    }
    m.named.set(name, show)
    cleanup(() => {
      current.value?.close()
      if (m.named.get(name) === show) m.named.delete(name)
    })
  },
  { immediate: true },
)
onBeforeUnmount(() => current.value?.close())
defineExpose({ close: () => current.value?.close() })
</script>
<template>
  <MenuPanel
    v-if="current"
    :key="current.key"
    :session="current"
    :theme="theme"
    :custom-class="customClass ?? cutomClass"
  >
    <slot :data="current.options" />
  </MenuPanel>
</template>
