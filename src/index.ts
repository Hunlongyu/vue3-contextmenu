import type { App } from 'vue'
import { manager, directive } from './manager'
import type { MenuOptions } from './types'
import ContextMenu from './components/ContextMenu.vue'
import ContextMenuItem from './components/ContextMenuItem.vue'
import ContextMenuSubmenu from './components/ContextMenuSubmenu.vue'
import ContextMenuGroup from './components/ContextMenuGroup.vue'
import ContextMenuSeparator from './components/ContextMenuSeparator.vue'
import ContextMenuCheckbox from './components/ContextMenuCheckbox.vue'
import ContextMenuRadio from './components/ContextMenuRadio.vue'
import ContextMenuToolbar from './components/ContextMenuToolbar.vue'
export { directive, useContextMenu, emitContext, hideContext } from './manager'
export type { MenuItem, OpenOptions, Theme, MenuOptions, Payload } from './types'
export {
  ContextMenu,
  ContextMenuItem,
  ContextMenuSubmenu,
  ContextMenuGroup,
  ContextMenuSeparator,
  ContextMenuCheckbox,
  ContextMenuRadio,
  ContextMenuToolbar,
  ContextMenu as Contextmenu,
  ContextMenuItem as ContextmenuItem,
  ContextMenuSubmenu as ContextmenuSubmenu,
}
const components = {
  ContextMenu,
  ContextMenuItem,
  ContextMenuSubmenu,
  ContextMenuGroup,
  ContextMenuSeparator,
  ContextMenuCheckbox,
  ContextMenuRadio,
  ContextMenuToolbar,
}
declare module 'vue' {
  interface GlobalComponents {
    ContextMenu: typeof ContextMenu
    ContextMenuItem: typeof ContextMenuItem
    ContextMenuSubmenu: typeof ContextMenuSubmenu
    ContextMenuGroup: typeof ContextMenuGroup
    ContextMenuSeparator: typeof ContextMenuSeparator
    ContextMenuCheckbox: typeof ContextMenuCheckbox
    ContextMenuRadio: typeof ContextMenuRadio
    ContextMenuToolbar: typeof ContextMenuToolbar
  }
  interface GlobalDirectives {
    vContextmenu: typeof directive
  }
}

export default {
  install(app: App) {
    const m = manager(app)
    app.provide('emitContext', (event: MouseEvent, value: MenuOptions = {}) =>
      m.open({ ...value, event }),
    )
    app.provide('hideContext', () => m.close())
    app.directive('contextmenu', directive)
    for (const [key, component] of Object.entries(components)) app.component(key, component)
  },
}
