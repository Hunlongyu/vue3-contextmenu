import { type App, type ObjectDirective } from 'vue';
import type { Session, OpenOptions, MenuOptions, MenuItem } from './types';
export declare function manager(app?: App<any> | undefined): {
    named: Map<string, (s: Session | null) => void>;
    open: ({ event, ...options }: OpenOptions) => Session | undefined;
    close: (restore?: boolean) => void;
    readonly current: Session | undefined;
};
export declare function useContextMenu(): {
    open: (o: OpenOptions) => void;
    close: () => void;
};
export declare function emitContext(event: MouseEvent, value?: MenuOptions): void;
export declare const roots: WeakMap<Element, {
    named: Map<string, (s: Session | null) => void>;
    open: ({ event, ...options }: OpenOptions) => Session | undefined;
    close: (restore?: boolean) => void;
    readonly current: Session | undefined;
}>;
export declare function hideContext(): void;
type Binding = MenuItem[] | MenuOptions;
export declare const directive: ObjectDirective<HTMLElement, Binding>;
export {};
