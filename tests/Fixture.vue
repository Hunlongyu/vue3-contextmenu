<script setup lang="ts">
import { ref, inject } from 'vue'
import { emitContext, type MenuItem } from '../src'
const id = ref(1)
const result = ref('')
const visible = ref(true)
const enabled = ref(false)
const emit = inject<typeof emitContext>('emitContext')!
const items: MenuItem[] = [
  { label: 'toggle', type: 'checkbox', checked: enabled },
  { label: 'disabled', disabled: true },
  { label: 'run', onClick: () => (result.value = 'ran') },
]
</script>
<template>
  <div v-contextmenu="{ name: 'a' }" data-testid="outer">
    outer
    <div v-contextmenu="{ name: 'b' }">inner</div>
  </div>
  <button @click.stop @pointerdown.stop>outside</button>
  <button v-if="visible" v-contextmenu="{ name: 'a', id }">first</button>
  <button v-contextmenu="items">second</button>
  <button @click="id++">update</button>
  <button @click="visible = false">remove</button>
  <button @contextmenu="emitContext($event, { name: 'b' })">direct</button>
  <button @contextmenu="emit($event, { name: 'b' })">injected</button>
  <ContextMenu name="a" theme="dark">
    <ContextMenuSubmenu label="more">
      <ContextMenuItem divider @item-click-handle="result = String($event.id)"
        >select</ContextMenuItem
      >
    </ContextMenuSubmenu>
  </ContextMenu>
  <ContextMenu name="b"
    ><ContextMenuCheckbox v-model="enabled">check</ContextMenuCheckbox></ContextMenu
  >
  <output>{{ result }}-{{ enabled }}</output>
  <div style="height: 200vh"></div>
</template>
