import { type Component } from 'vue';
import { type Payload } from '../types';
type __VLS_Props = {
    label?: string;
    icon?: Component;
    disabled?: boolean;
    divider?: boolean;
    danger?: boolean;
    shortcut?: string;
    kind?: 'checkbox' | 'radio';
    checked?: boolean;
};
type __VLS_Slots = {
    default?(): unknown;
    icon?(): unknown;
    submenu?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
    itemClickHandle: (data: Payload) => any;
    change: (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
    onItemClickHandle?: ((data: Payload) => any) | undefined;
    onChange?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
