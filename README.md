# vue3-contextmenu

Vue 3.5 右键菜单组件库，使用 Windows 11 风格的圆角、半透明面板和深浅主题。运行时只依赖 Vue。示例中的文件操作仅在页面内演示。

[在线演示](https://hunlongyu.github.io/vue3-contextmenu/) · [版本与安装包](https://github.com/Hunlongyu/vue3-contextmenu/releases/latest) · [反馈问题](https://github.com/Hunlongyu/vue3-contextmenu/issues)

![桌面右键菜单与排序子菜单](https://raw.githubusercontent.com/Hunlongyu/vue3-contextmenu/v1.0.2/preview.png)

## 安装

以下示例适用于 1.x，需要 Vue 3.5 或更高的 3.x 版本。

```sh
pnpm add vue3-contextmenu@^1
```

也可直接安装 GitHub Release 中经过验证的压缩包。

```sh
pnpm add https://github.com/Hunlongyu/vue3-contextmenu/releases/download/v1.0.2/vue3-contextmenu-1.0.2.tgz
```

```ts
import { createApp } from 'vue'
import menu from 'vue3-contextmenu'
import 'vue3-contextmenu/style.css'
import App from './App.vue'

createApp(App).use(menu).mount('#app')
```

## 数据指令和函数式调用

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useContextMenu, type MenuItem } from 'vue3-contextmenu'

const { open, close } = useContextMenu()
const visible = ref(true)
const size = ref('small')
const items: MenuItem[] = [
  { label: '复制', shortcut: 'Ctrl+C', onClick: data => console.log(data.id) },
  { label: '粘贴', disabled: true },
  { type: 'separator' },
  { label: '查看', children: [
    { type: 'radio', label: '大图标', model: size, value: 'large' },
    { type: 'radio', label: '小图标', model: size, value: 'small' },
    { type: 'checkbox', label: '显示扩展名', checked: visible },
  ] },
]

function show(event: MouseEvent) {
  open({ event, items, id: 42, theme: 'auto' })
}
</script>

<template>
  <div v-contextmenu="items">基础菜单</div>
  <div v-contextmenu="{ items, id: 35, theme: 'dark' }">传递数据</div>
  <button @contextmenu="show">动态菜单</button>
  <button @click="close">关闭</button>
</template>
```

在 setup 内调用 `useContextMenu()`。函数式调用可单独导入，无需注册插件。快捷键文字仅供展示，业务快捷键由应用监听。

## 命名菜单和插槽

```vue
<script setup lang="ts">
import { ref } from 'vue'
const pinned = ref(false)
</script>

<template>
  <button v-contextmenu="{ name: 'files', id: 1 }">文件 A</button>
  <button v-contextmenu="{ name: 'files', id: 2 }">文件 B</button>
  <ContextMenu name="files" v-slot="{ data }">
    <ContextMenuToolbar>
      <ContextMenuItem @click="console.log(data.id)">打开</ContextMenuItem>
      <ContextMenuItem disabled>剪切</ContextMenuItem>
    </ContextMenuToolbar>
    <ContextMenuSeparator />
    <ContextMenuSubmenu label="更多">
      <ContextMenuCheckbox v-model="pinned">置顶</ContextMenuCheckbox>
      <ContextMenuItem @item-click-handle="console.log($event.id)">属性</ContextMenuItem>
    </ContextMenuSubmenu>
  </ContextMenu>
</template>
```

每个 Vue 应用内使用唯一的菜单名。指令支持数组或带有 `items` 或 `name` 的对象。打开时优先使用 `items`。自定义字段传给回调和默认插槽。

| API | 用法 |
| --- | --- |
| ContextMenu | name、theme、customClass，实例方法 close() |
| ContextMenuItem | label、icon、shortcut、disabled、divider、danger，支持默认插槽和 #icon |
| ContextMenuSubmenu | label 或 #label，默认插槽放入下一级菜单项 |
| ContextMenuGroup / ContextMenuToolbar | 带 label 的分组 / 横向工具栏 |
| ContextMenuCheckbox / ContextMenuRadio | 布尔 v-model / 字符串 v-model 和 value |
| MenuItem.type | item、separator、checkbox、radio、group、toolbar |
| MenuItem.children | 子菜单、分组或工具栏中的菜单项 |
| MenuItem.icon | Vue 组件，可使用自己的 SVG 组件 |
| MenuItem.onClick | (data, event) 回调，data 为打开菜单时的选项 |
| MenuItem.checked / model | 复选值使用 boolean 或 Ref&lt;boolean&gt;，单选组共享 Ref&lt;string&gt; |

## 常见问题

- **嵌套触发区**：父子元素可以分别绑定 v-contextmenu，内层优先。要在同一页面使用不同菜单，请给每个 ContextMenu 设置不同的 name。
- **获取右键目标的文本**：在 contextmenu 事件中读取 currentTarget。指令的绑定表达式在渲染时执行，无法直接读取右键事件。
- **手动关闭**：在 setup 中获取 useContextMenu() 返回的 close，在树节点切换或路由变化时调用。旧版 inject('hideContext') 仍可用。
- **禁用光标**：默认显示禁止光标，可通过 CSS 变量 --vcm-disabled-cursor 设置。
- **类型声明**：包内包含 TypeScript 类型，无需安装额外的 @types 包。

~~~vue
<script setup lang="ts">
import { useContextMenu } from 'vue3-contextmenu'

const { open } = useContextMenu()
function showText(event: MouseEvent) {
  const text = (event.currentTarget as HTMLElement).innerText
  open({ event, items: [{ label: text, onClick: () => console.log(text) }] })
}
</script>

<template>
  <button @contextmenu="showText">项目资料</button>
</template>
~~~

## 键盘和主题

聚焦指令元素后按菜单键或 Shift+F10 打开。上下键移动，Home 和 End 跳转首尾，右键展开，左键返回，Enter 或空格选择，Esc 关闭当前层。点击外部、滚动页面或调整窗口大小会关闭菜单。

主题支持 `auto`（默认）、`light`、`dark`。菜单挂载到 body，可在全局样式中设置变量，或通过 customClass 指定样式类。

```css
:root {
  --vcm-border-radius: 8px;
  --vcm-item-height: 34px;
  --vcm-font-size: 14px;
  --vcm-z-index: 10000;
}
```

支持 backdrop-filter 的浏览器默认启用半透明背景，浅色不透明度为 82%，深色为 80%，模糊半径为 24px。系统要求减少透明效果或启用强制颜色时，使用实色背景。通过 `--vcm-opacity: 90%` 调高背景不透明度，或通过 `--vcm-blur: 12px` 调低模糊强度。文字和图标保持清晰。指定 `--vcm-background` 后优先使用自定义颜色。

颜色变量包括 `--vcm-background`、`--vcm-color`、`--vcm-border-color`、`--vcm-hover-background` 和 `--vcm-accent-color`。建议使用支持 CSS light-dark() 的现代浏览器。

## 从 0.2.x 迁移

- Vue 最低版本为 3.5。保留插件注册、命名指令、emitContext、hideContext、旧组件导出别名和 itemClickHandle 事件。
- 原样式路径 `vue3-contextmenu/dist/vue3-contextmenu.css` 仍可用。内部 CSS 类名已更新，旧的样式覆盖需要迁移。
- 提供 ESM 和 CommonJS。CommonJS 默认插件使用 `require('vue3-contextmenu').default`。旧 UMD 和直接引用 dist 下 JS 文件的用法已移除。

## 本地开发

使用 pnpm 12.31.0。本项目在 Node.js 26 上验证。首次运行浏览器测试，如无本机 Edge，请先执行 `pnpm exec playwright install chromium`。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm build:docs
pnpm preview
pnpm audit
```

组件产物写入 dist，演示站写入 docs。运行 pnpm dev 后按终端显示的地址打开示例。

MIT
