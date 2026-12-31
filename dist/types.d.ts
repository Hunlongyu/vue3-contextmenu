import type { Component, Ref, InjectionKey } from 'vue';
export type Theme = 'dark' | 'light' | 'auto';
export type Payload = {
    name?: string;
    [key: string]: unknown;
};
export interface MenuItem {
    type?: 'item' | 'checkbox' | 'radio' | 'group' | 'toolbar' | 'separator';
    label?: string;
    shortcut?: string;
    icon?: Component;
    disabled?: boolean;
    danger?: boolean;
    divider?: boolean;
    children?: MenuItem[];
    checked?: boolean | Ref<boolean>;
    model?: Ref<string> | string;
    value?: string;
    onClick?: (payload: Payload, event: MouseEvent) => void;
}
export interface MenuOptions extends Payload {
    items?: MenuItem[];
    theme?: Theme;
    customClass?: string;
}
export interface OpenOptions extends MenuOptions {
    event: MouseEvent | KeyboardEvent;
}
export interface Session {
    key: symbol;
    options: MenuOptions;
    x: number;
    y: number;
    owner: EventTarget | null;
    close: () => void;
    keyboardMode: Ref<boolean>;
    panels: Set<HTMLElement>;
}
export interface Level {
    session: Session;
    active: Ref<string>;
    select: (id: string, delay?: number, trigger?: HTMLButtonElement | null) => void;
    cancel: () => void;
}
export declare const levelKey: InjectionKey<Level>;
