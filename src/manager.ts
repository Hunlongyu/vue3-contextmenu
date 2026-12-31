import {
  getCurrentInstance,
  h,
  ref,
  render,
  onScopeDispose,
  type App,
  type ObjectDirective,
} from 'vue'
import type { Session, OpenOptions, MenuOptions, MenuItem } from './types'
import Panel from './components/MenuPanel.vue'
import Items from './components/MenuItems.vue'

function createManager(app?: App) {
  const named = new Map<string, (s: Session | null) => void>()
  let current: Session | undefined
  let cleanup: (() => void) | undefined
  function close(restore = true) {
    if (!current) return
    const { owner } = current
    if (last === current) last = undefined
    current = undefined
    const dispose = cleanup
    cleanup = undefined
    dispose?.()
    if (restore && owner instanceof HTMLElement) owner.focus({ preventScroll: true })
  }
  function open({ event, ...options }: OpenOptions) {
    const target = named.get(options.name ?? '')
    if (!options.items && !target) return
    event.preventDefault()
    close(false)
    const owner = event.currentTarget ?? event.target ?? document.activeElement
    const rect = owner instanceof Element ? owner.getBoundingClientRect() : null
    const pointer = 'clientX' in event && (event.clientX || event.clientY || event.button === 2)
    const s: Session = {
      key: Symbol('menu-session'),
      options,
      owner,
      keyboardMode: ref(event instanceof KeyboardEvent),
      panels: new Set(),
      x: pointer ? event.clientX : (rect?.left ?? 0),
      y: pointer ? event.clientY : (rect?.bottom ?? 0),
      close: () => {
        if (current === s) close()
      },
    }
    current = s
    last = s
    const controller = new AbortController()
    const config = { capture: true, signal: controller.signal }
    function outside(e: Event) {
      if ([...s.panels].some((p) => e.composedPath().includes(p))) return
      close(false)
    }
    document.addEventListener('pointerdown', outside, config)
    document.addEventListener('click', outside, config)
    document.addEventListener('scroll', outside, config)
    document.addEventListener('focusin', outside, config)
    window.addEventListener('resize', outside, config)
    window.addEventListener('blur', outside, { signal: controller.signal })
    if (options.items) {
      const host = document.createElement('div')
      const vnode = h(Panel, { session: s }, () => h(Items, { items: options.items! }))
      if (app) vnode.appContext = app._context
      cleanup = () => {
        controller.abort()
        render(null, host)
      }
      render(vnode, host)
    } else if (target) {
      cleanup = () => {
        controller.abort()
        target(null)
      }
      target(s)
    }
    return s
  }
  return {
    named,
    open,
    close,
    get current() {
      return current
    },
  }
}
const managers = new WeakMap<App, ReturnType<typeof createManager>>()
const legacy = createManager()
export function manager(app = getCurrentInstance()?.appContext.app) {
  if (!app) return legacy
  let m = managers.get(app)
  if (!m) {
    m = createManager(app)
    managers.set(app, m)
    app.onUnmount(() => m?.close(false))
  }
  return m
}
export function useContextMenu() {
  const m = manager()
  let owned: Session | undefined
  onScopeDispose(() => owned?.close())
  return {
    open: (o: OpenOptions) => {
      owned = m.open(o)
    },
    close: () => m.close(),
  }
}
export function emitContext(event: MouseEvent, value: MenuOptions = {}) {
  const el = event.currentTarget ?? event.target
  const app = el instanceof Element ? el.closest('[data-v-app]') : null
  const m = (app && roots.get(app)) || legacy
  m.open({ ...value, event })
}
export const roots = new WeakMap<Element, ReturnType<typeof createManager>>()
export function hideContext() {
  legacy.close()
  last?.close()
}
let last: Session | undefined
type Binding = MenuItem[] | MenuOptions
const bindings = new WeakMap<HTMLElement, { value: Binding; dispose: () => void }>()
export const directive: ObjectDirective<HTMLElement, Binding> = {
  mounted(el, binding, vnode) {
    const m = manager(binding.instance?.$?.appContext.app ?? vnode.appContext?.app)
    const controller = new AbortController()
    const state = {
      value: binding.value,
      dispose() {
        controller.abort()
        if (m.current?.owner === el) m.close(false)
        if (added) el.removeAttribute('tabindex')
      },
    }
    const added = el.tabIndex < 0 && !el.hasAttribute('tabindex')
    if (added) el.tabIndex = 0
    function show(event: MouseEvent | KeyboardEvent) {
      if (event.defaultPrevented) return
      const value = state.value
      m.open({ ...(Array.isArray(value) ? { items: value } : value), event })
    }
    el.addEventListener('contextmenu', show, { signal: controller.signal })
    el.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) show(e)
      },
      { signal: controller.signal },
    )
    bindings.set(el, state)
  },
  updated(el, { value }) {
    const b = bindings.get(el)
    if (b) b.value = value
  },
  unmounted(el) {
    bindings.get(el)?.dispose()
    bindings.delete(el)
  },
}
