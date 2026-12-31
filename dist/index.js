import { Fragment as l, Teleport as m, createBlock as F, createCommentVNode as I, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, defineComponent as e, getCurrentInstance as u, h, inject as f, isRef as p, mergeModels as t, nextTick as d, normalizeClass as g, onBeforeUnmount as _, onMounted as v, onScopeDispose as y, openBlock as b, provide as x, ref as S, render as C, renderList as ee, renderSlot as w, resolveComponent as te, resolveDynamicComponent as ne, shallowRef as re, toDisplayString as T, unref as E, useId as ie, useModel as D, useSlots as ae, useTemplateRef as O, watch as k, withCtx as A, withModifiers as j } from "vue";
// src/position.ts
function M(e, t, n, r) {
	let i = r - n - 6;
	return e <= i ? Math.max(6, e) : Math.max(6, t >= 6 ? Math.min(t, i) : i);
}
// src/types.ts
var N = Symbol("menu"), 
// src/components/MenuPanel.vue?vue&type=script&setup=true&lang.ts
oe = [
	"data-submenu",
	"data-theme",
	"data-keyboard"
], 
// src/components/MenuPanel.vue
P = /*@__PURE__*/ e({
	__name: "MenuPanel",
	props: {
		session: {},
		anchor: {},
		theme: {},
		keyboard: { type: Boolean },
		customClass: {}
	},
	emits: ["back"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = O("panel"), o = S(""), s = n.session.keyboardMode, c;
		function l() {
			clearTimeout(c);
		}
		function u(e, t = 0, n) {
			function r() {
				o.value && o.value !== e && n?.isConnected && !i.value?.contains(document.activeElement) && (n.disabled ? i.value : n)?.focus({ preventScroll: !0 }), o.value = e;
			}
			l(), t ? c = setTimeout(r, t) : r();
		}
		function h() {
			let e = i.value, { offsetWidth: t, offsetHeight: r } = e, a = n.anchor?.getBoundingClientRect(), o = n.anchor?.closest(".vcm")?.getBoundingClientRect(), s = o ? o.right - 10 : n.session.x, c = o ? o.left + 10 - t : s - t, l = a ? a.top - 3 : n.session.y;
			e.style.left = M(s, c, t, innerWidth) + "px", e.style.top = M(l, a ? -1 : l - r, r, innerHeight) + "px";
		}
		function f() {
			return Array.from(i.value.querySelectorAll("button.vcm-item:enabled"));
		}
		function p(e) {
			s.value = !0;
			let t = f(), i = t.indexOf(document.activeElement), a = t[i];
			switch (e.key) {
				case "Tab":
					n.session.close();
					return;
				case "Escape":
				case "ArrowLeft":
					n.anchor ? r("back") : e.key === "Escape" && n.session.close();
					break;
				case "ArrowRight":
					a?.hasAttribute("aria-haspopup") && a.click();
					break;
				case "Enter":
				case " ":
					a?.click();
					break;
				case "Home":
				case "End":
				case "ArrowDown":
				case "ArrowUp":
					u(""), t[((e.key === "Home" ? 0 : e.key === "End" ? t.length - 1 : e.key === "ArrowDown" ? i + 1 : i < 0 ? -1 : i - 1) + t.length) % t.length]?.focus();
					break;
				default: return;
			}
			e.preventDefault(), e.stopPropagation();
		}
		x(N, {
			active: o,
			select: u,
			cancel: l,
			session: n.session
		}), k(() => n.keyboard, (e) => {
			e && f()[0]?.focus();
		});
		let d;
		return v(() => {
			let e = i.value;
			n.session.panels.add(e), h(), d = new ResizeObserver(h), d.observe(e), (!n.anchor || n.keyboard) && (f()[0] ?? e).focus({ preventScroll: !0 });
		}), _(() => {
			l(), d?.disconnect(), n.session.panels.delete(i.value);
		}), (t, n) => (b(), F(m, { to: "body" }, [a("div", {
			ref_key: "panel",
			ref: i,
			role: "menu",
			tabindex: "-1",
			class: g(["vcm", e.customClass ?? e.session.options.customClass]),
			"data-submenu": e.anchor ? !0 : void 0,
			"data-theme": e.theme ?? e.session.options.theme ?? "auto",
			"data-keyboard": E(s),
			onPointermove: n[0] ||= (e) => s.value = !1,
			onPointerdown: n[1] ||= (e) => s.value = !1,
			onKeydown: p,
			onScroll: n[2] ||= j((e) => u(""), ["self"]),
			onContextmenu: n[3] ||= j(() => {}, ["prevent"]),
			onClick: n[4] ||= j(() => {}, ["stop"])
		}, [w(t.$slots, "default")], 42, oe)]));
	}
}), 
// \0plugin-vue:export-helper
n = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, 
// src/components/ContextMenuSeparator.vue
r = {}, se = {
	class: "vcm-line",
	role: "separator"
}, L = /*#__PURE__*/ n(r, [["render", function(e, t) {
	return b(), i("div", se);
}]]), 
// src/components/ContextMenuItem.vue?vue&type=script&setup=true&lang.ts
ce = [
	"role",
	"aria-checked",
	"disabled",
	"aria-haspopup",
	"aria-expanded"
], le = { class: "vcm-icon" }, ue = { class: "vcm-label" }, de = {
	key: 0,
	class: "vcm-shortcut"
}, et = {
	key: 1,
	width: "12",
	height: "12",
	viewBox: "0 0 12 12"
}, 
// src/components/ContextMenuItem.vue
R = /*@__PURE__*/ e({
	__name: "ContextMenuItem",
	props: {
		label: {},
		icon: { type: [Object, Function] },
		disabled: { type: Boolean },
		divider: { type: Boolean },
		danger: { type: Boolean },
		shortcut: {},
		kind: {},
		checked: { type: Boolean }
	},
	emits: [
		"click",
		"itemClickHandle",
		"change"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, o = ae(), { active: c, select: u, cancel: h, session: p } = f(N), m = ie(), d = O("button"), _ = S(!1);
		function v() {
			_.value = !1, u(o.submenu && !n.disabled ? m : "", 120, d.value);
		}
		function y(e) {
			n.disabled || (o.submenu ? (_.value = !0, u(m)) : (n.kind && r("change", n.kind === "radio" || !n.checked), r("itemClickHandle", p.options), r("click", e), p.close()));
		}
		function x() {
			u(""), d.value?.focus();
		}
		return (t, n) => (b(), i(l, null, [
			a("button", {
				ref_key: "button",
				ref: d,
				type: "button",
				tabindex: "-1",
				class: g(["vcm-item", { "vcm-danger": e.danger }]),
				role: e.kind ? "menuitem" + e.kind : "menuitem",
				"aria-checked": e.kind ? !!e.checked : void 0,
				disabled: e.disabled,
				"aria-haspopup": o.submenu ? "menu" : void 0,
				"aria-expanded": o.submenu ? E(c) === E(m) : void 0,
				onPointerenter: v,
				onPointerleave: n[0] ||= (...e) => E(h) && E(h)(...e),
				onClick: y
			}, [
				a("span", le, [e.checked ? (b(), i(l, { key: 0 }, [s(T(e.kind === "radio" ? "●" : "✓"), 1)], 64)) : w(t.$slots, "icon", {}, () => [e.icon ? (b(), F(ne(e.icon), { key: 0 })) : I("", !0)], void 0, 1)]),
				a("span", ue, [w(t.$slots, "default", {}, () => [s(T(e.label), 1)])]),
				e.shortcut ? (b(), i("span", de, T(e.shortcut), 1)) : I("", !0),
				o.submenu ? (b(), i("svg", et, [...n[1] ||= [a("path", {
					d: "m4 2 4 4-4 4",
					stroke: "currentColor",
					fill: "none",
					"stroke-linecap": "round"
				}, null, -1)]])) : I("", !0)
			], 42, ce),
			o.submenu && E(c) === E(m) && d.value ? (b(), F(P, {
				key: 0,
				anchor: d.value,
				session: E(p),
				keyboard: _.value,
				theme: d.value.closest(".vcm")?.getAttribute("data-theme"),
				onBack: x
			}, {
				default: A(() => [w(t.$slots, "submenu")]),
				_: 3
			}, 8, [
				"anchor",
				"session",
				"keyboard",
				"theme"
			])) : I("", !0),
			e.divider ? (b(), F(L, { key: 1 })) : I("", !0)
		], 64));
	}
}), 
// src/components/ContextMenuGroup.vue?vue&type=script&setup=true&lang.ts
tt = ["aria-label"], nt = {
	key: 0,
	class: "vcm-title"
}, 
// src/components/ContextMenuGroup.vue
z = /*@__PURE__*/ e({
	__name: "ContextMenuGroup",
	props: { label: {} },
	setup(e) {
		return (t, n) => (b(), i("div", {
			role: "group",
			"aria-label": e.label
		}, [e.label ? (b(), i("div", nt, T(e.label), 1)) : I("", !0), w(t.$slots, "default")], 8, tt));
	}
}), 
// src/components/ContextMenuToolbar.vue
B = {}, rt = {
	role: "group",
	class: "vcm-tools"
}, V = /*#__PURE__*/ n(B, [["render", function(e, t) {
	return b(), i("div", rt, [w(e.$slots, "default")]);
}]]), 
// src/components/MenuItems.vue
it = /*@__PURE__*/ e({
	__name: "MenuItems",
	props: { items: {} },
	setup(e) {
		let { session: t } = f(N);
		return (n, r) => {
			let a = te("MenuItems", !0);
			return b(!0), i(l, null, ee(e.items, (e, n) => (b(), i(l, { key: n }, [e.type === "separator" ? (b(), F(L, { key: 0 })) : e.type === "toolbar" ? (b(), F(V, { key: 1 }, {
				default: A(() => [c(a, { items: e.children ?? [] }, null, 8, ["items"])]),
				_: 2
			}, 1024)) : e.type === "group" ? (b(), F(z, {
				key: 2,
				label: e.label
			}, {
				default: A(() => [c(a, { items: e.children ?? [] }, null, 8, ["items"])]),
				_: 2
			}, 1032, ["label"])) : (b(), F(R, {
				key: 3,
				label: e.label,
				icon: e.icon,
				shortcut: e.shortcut,
				disabled: e.disabled,
				divider: e.divider,
				danger: e.danger,
				kind: e.type === "checkbox" || e.type === "radio" ? e.type : void 0,
				checked: e.model === void 0 ? E(e.checked) : E(e.model) === e.value,
				onChange: (t) => function(e, t) {
					p(e.model) ? e.model.value = e.value ?? "" : e.model === void 0 ? p(e.checked) ? e.checked.value = t : e.checked = t : e.model = e.value ?? "";
				}(e, t),
				onClick: (n) => e.onClick?.(E(t).options, n)
			}, o({ _: 2 }, [e.children ? {
				name: "submenu",
				fn: A(() => [c(a, { items: e.children }, null, 8, ["items"])]),
				key: "0"
			} : void 0]), 1032, [
				"label",
				"icon",
				"shortcut",
				"disabled",
				"divider",
				"danger",
				"kind",
				"checked",
				"onChange",
				"onClick"
			]))], 64))), 128);
		};
	}
});
// src/manager.ts
function H(e) {
	let t = /* @__PURE__ */ new Map(), n, r;
	function i(e = !0) {
		if (!n) return;
		let { owner: t } = n;
		q === n && (q = void 0), n = void 0;
		let i = r;
		r = void 0, i?.(), e && t instanceof HTMLElement && t.focus({ preventScroll: !0 });
	}
	return {
		named: t,
		open: function({ event: a, ...o }) {
			let s = t.get(o.name ?? "");
			if (!o.items && !s) return;
			a.preventDefault(), i(!1);
			let c = a.currentTarget ?? a.target ?? document.activeElement, l = c instanceof Element ? c.getBoundingClientRect() : null, u = "clientX" in a && (a.clientX || a.clientY || a.button === 2), f = {
				key: Symbol("menu-session"),
				options: o,
				owner: c,
				keyboardMode: S(a instanceof KeyboardEvent),
				panels: /* @__PURE__ */ new Set(),
				x: u ? a.clientX : l?.left ?? 0,
				y: u ? a.clientY : l?.bottom ?? 0,
				close: () => {
					n === f && i();
				}
			};
			n = f, q = f;
			let p = new AbortController(), m = {
				capture: !0,
				signal: p.signal
			};
			function d(e) {
				[...f.panels].some((t) => e.composedPath().includes(t)) || i(!1);
			}
			if (document.addEventListener("pointerdown", d, m), document.addEventListener("click", d, m), document.addEventListener("scroll", d, m), document.addEventListener("focusin", d, m), window.addEventListener("resize", d, m), window.addEventListener("blur", d, { signal: p.signal }), o.items) {
				let t = document.createElement("div"), n = h(P, { session: f }, () => h(it, { items: o.items }));
				e && (n.appContext = e._context), r = () => {
					p.abort(), C(null, t);
				}, C(n, t);
			} else s && (r = () => {
				p.abort(), s(null);
			}, s(f));
			return f;
		},
		close: i,
		get current() {
			return n;
		}
	};
}
var U = /* @__PURE__ */ new WeakMap(), W = H();
function G(e = u()?.appContext.app) {
	if (!e) return W;
	let t = U.get(e);
	return t || (t = H(e), U.set(e, t), e.onUnmount(() => t?.close(!1))), t;
}
function at() {
	let e = G(), t;
	return y(() => t?.close()), {
		open: (n) => {
			t = e.open(n);
		},
		close: () => e.close()
	};
}
function ot(e, t = {}) {
	let n = e.currentTarget ?? e.target, r = n instanceof Element ? n.closest("[data-v-app]") : null;
	(r && K.get(r) || W).open({
		...t,
		event: e
	});
}
var K = /* @__PURE__ */ new WeakMap();
function st() {
	W.close(), q?.close();
}
var q, J = /* @__PURE__ */ new WeakMap(), Y = {
	mounted(e, t, n) {
		let r = G(t.instance?.$?.appContext.app ?? n.appContext?.app), i = new AbortController(), a = {
			value: t.value,
			dispose() {
				i.abort(), r.current?.owner === e && r.close(!1), o && e.removeAttribute("tabindex");
			}
		}, o = e.tabIndex < 0 && !e.hasAttribute("tabindex");
		function s(e) {
			if (e.defaultPrevented) return;
			let t = a.value;
			r.open({
				...Array.isArray(t) ? { items: t } : t,
				event: e
			});
		}
		o && (e.tabIndex = 0), e.addEventListener("contextmenu", s, { signal: i.signal }), e.addEventListener("keydown", (e) => {
			(e.key === "ContextMenu" || e.shiftKey && e.key === "F10") && s(e);
		}, { signal: i.signal }), J.set(e, a);
	},
	updated(e, { value: t }) {
		let n = J.get(e);
		n && (n.value = t);
	},
	unmounted(e) {
		J.get(e)?.dispose(), J.delete(e);
	}
}, 
// src/components/ContextMenu.vue
X = /*@__PURE__*/ e({
	__name: "ContextMenu",
	props: {
		name: {},
		theme: {},
		customClass: {},
		cutomClass: {}
	},
	setup(e, { expose: t }) {
		let n = e, r = u().appContext.app, i = G(r), a = re(null);
		return d(() => {
			typeof Element < "u" && r._container instanceof Element && K.set(r._container, i);
		}), k(() => n.name ?? "", (e, t, n) => {
			let r = (e) => {
				a.value = e;
			};
			i.named.set(e, r), n(() => {
				a.value?.close(), i.named.get(e) === r && i.named.delete(e);
			});
		}, { immediate: !0 }), _(() => a.value?.close()), t({ close: () => a.value?.close() }), (t, n) => a.value ? (b(), F(P, {
			key: a.value.key,
			session: a.value,
			theme: e.theme,
			"custom-class": e.customClass ?? e.cutomClass
		}, {
			default: A(() => [w(t.$slots, "default", { data: a.value.options })]),
			_: 3
		}, 8, [
			"session",
			"theme",
			"custom-class"
		])) : I("", !0);
	}
}), 
// src/components/ContextMenuSubmenu.vue
Z = /*@__PURE__*/ e({
	__name: "ContextMenuSubmenu",
	props: { label: {} },
	setup(e) {
		return (t, n) => (b(), F(R, null, o({
			submenu: A(() => [w(t.$slots, "default")]),
			default: A(() => [w(t.$slots, "label", {}, () => [s(T(e.label), 1)])]),
			_: 2
		}, [t.$slots.icon ? {
			name: "icon",
			fn: A(() => [w(t.$slots, "icon")]),
			key: "0"
		} : void 0]), 1024));
	}
}), 
// src/components/ContextMenuCheckbox.vue
Q = /*@__PURE__*/ e({
	__name: "ContextMenuCheckbox",
	props: {
		modelValue: { type: Boolean },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = D(e, "modelValue");
		return (e, n) => (b(), F(R, {
			kind: "checkbox",
			checked: t.value,
			onChange: n[0] ||= (e) => t.value = e
		}, {
			default: A(() => [w(e.$slots, "default")]),
			_: 3
		}, 8, ["checked"]));
	}
}), 
// src/components/ContextMenuRadio.vue
$ = /*@__PURE__*/ e({
	__name: "ContextMenuRadio",
	props: /*@__PURE__*/ t({ value: {} }, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = D(e, "modelValue");
		return (n, r) => (b(), F(R, {
			kind: "radio",
			checked: t.value === e.value,
			onChange: r[0] ||= (n) => t.value = e.value
		}, {
			default: A(() => [w(n.$slots, "default")]),
			_: 3
		}, 8, ["checked"]));
	}
}), 
// src/index.ts
ct = {
	ContextMenu: X,
	ContextMenuItem: R,
	ContextMenuSubmenu: Z,
	ContextMenuGroup: z,
	ContextMenuSeparator: L,
	ContextMenuCheckbox: Q,
	ContextMenuRadio: $,
	ContextMenuToolbar: V
}, lt = { install(e) {
	let t = G(e);
	e.provide("emitContext", (e, n = {}) => t.open({
		...n,
		event: e
	})), e.provide("hideContext", () => t.close()), e.directive("contextmenu", Y);
	for (let [t, n] of Object.entries(ct)) e.component(t, n);
} };
export { X as ContextMenu, X as Contextmenu, Q as ContextMenuCheckbox, z as ContextMenuGroup, R as ContextMenuItem, R as ContextmenuItem, $ as ContextMenuRadio, L as ContextMenuSeparator, Z as ContextMenuSubmenu, Z as ContextmenuSubmenu, V as ContextMenuToolbar, lt as default, Y as directive, ot as emitContext, st as hideContext, at as useContextMenu };
