import type { App } from 'vue';
import { directive } from './manager';
import ContextMenu from './components/ContextMenu.vue';
import ContextMenuItem from './components/ContextMenuItem.vue';
import ContextMenuSubmenu from './components/ContextMenuSubmenu.vue';
import ContextMenuGroup from './components/ContextMenuGroup.vue';
import ContextMenuSeparator from './components/ContextMenuSeparator.vue';
import ContextMenuCheckbox from './components/ContextMenuCheckbox.vue';
import ContextMenuRadio from './components/ContextMenuRadio.vue';
import ContextMenuToolbar from './components/ContextMenuToolbar.vue';
export { directive, useContextMenu, emitContext, hideContext } from './manager';
export type { MenuItem, OpenOptions, Theme, MenuOptions, Payload } from './types';
export { ContextMenu, ContextMenuItem, ContextMenuSubmenu, ContextMenuGroup, ContextMenuSeparator, ContextMenuCheckbox, ContextMenuRadio, ContextMenuToolbar, ContextMenu as Contextmenu, ContextMenuItem as ContextmenuItem, ContextMenuSubmenu as ContextmenuSubmenu, };
declare module 'vue' {
    interface GlobalComponents {
        ContextMenu: typeof ContextMenu;
        ContextMenuItem: typeof ContextMenuItem;
        ContextMenuSubmenu: typeof ContextMenuSubmenu;
        ContextMenuGroup: typeof ContextMenuGroup;
        ContextMenuSeparator: typeof ContextMenuSeparator;
        ContextMenuCheckbox: typeof ContextMenuCheckbox;
        ContextMenuRadio: typeof ContextMenuRadio;
        ContextMenuToolbar: typeof ContextMenuToolbar;
    }
    interface GlobalDirectives {
        vContextmenu: typeof directive;
    }
}
declare const _default: {
    install(app: App): void;
};
export default _default;
