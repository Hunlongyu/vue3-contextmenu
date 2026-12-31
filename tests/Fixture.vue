<script setup lang="ts">
import { ref, inject, reactive, nextTick } from 'vue'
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

const radio = ref('A')
const choices = reactive(
  ['A', 'B'].map((value) => ({ type: 'radio' as const, label: value, value, model: radio })),
)
async function reopen() {
  const show = (id: string) =>
    emit(new MouseEvent('contextmenu', { button: 2, clientX: 200, clientY: 200 }), {
      name: 'repeat',
      id,
    })
  show('old')
  await nextTick()
  show('new')
}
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
  <button @click="reopen">reopen</button>
  <button v-contextmenu="choices">choices</button>
  <span data-testid="radio">{{ radio }}</span>
  <ContextMenu name="repeat" v-slot="{ data }">
    <ContextMenuItem @item-click-handle="result = String($event.id)">{{ data.id }}</ContextMenuItem>
  </ContextMenu>
  <output>{{ result }}-{{ enabled }}</output>
  <div style="height: 200vh"></div>
</template>
