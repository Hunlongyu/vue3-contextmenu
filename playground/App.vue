<script setup lang="ts">
import { ref, computed, onMounted, useTemplateRef } from 'vue'
import {
  Monitor,
  Folder,
  FileText,
  Trash2,
  Copy,
  Scissors,
  Clipboard,
  Share2,
  PenLine,
  LayoutGrid,
  ArrowUpDown,
  RefreshCw,
  Plus,
  Palette,
  SquareTerminal,
  Settings,
  Ellipsis,
  CodeXml,
  BookOpen,
  Sun,
  Moon,
  MousePointer2,
  Table2,
  List,
  Layers,
  Check,
  X,
  Image,
  Mouse,
  ChevronDown,
} from '@lucide/vue'
import { useContextMenu, type MenuItem, type Theme } from '../src'
import Wallpaper from './Wallpaper.vue'
const { open, close } = useContextMenu()
const theme = ref<Theme>('auto')
const mode = ref(0)
const grid = ref('中等图标')
const iconsVisible = ref(true)
const message = ref('')
const dialog = useTemplateRef('dialog')

const source = ref(false)
const examples = [
  ['桌面', Monitor],
  ['文件', Folder],
  ['基础', List],
  ['多级', Layers],
  ['表格', Table2],
  ['长菜单', ChevronDown],
] as const
const files = [
  ['此电脑', Monitor],
  ['项目资料', Folder],
  ['风景.png', Image],
  ['说明.txt', FileText],
  ['回收站', Trash2],
] as const
const themes = ['auto', 'light', 'dark'] as const
const themeNames = { auto: '跟随系统', light: '浅色', dark: '深色' }
let timer: ReturnType<typeof setTimeout>
function note(text: string) {
  message.value = text
  clearTimeout(timer)
  timer = setTimeout(() => (message.value = ''), 2000)
}
function action(label: string, icon?: MenuItem['icon'], shortcut?: string): MenuItem {
  return {
    label,
    icon,
    shortcut,
    onClick: ({ file }) => note(file ? file + ' · ' + label : label),
  }
}
const line: MenuItem = { type: 'separator' }
const view: MenuItem = {
  label: '查看',
  icon: LayoutGrid,
  children: [
    ...['大图标', '中等图标', '小图标'].map((value) => ({
      label: value,
      type: 'radio' as const,
      model: grid,
      value,
    })),
    line,
    { type: 'checkbox', label: '显示桌面图标', checked: iconsVisible },
  ],
}
const sort: MenuItem = {
  label: '排序方式',
  icon: ArrowUpDown,
  children: ['名称', '大小', '项目类型', '修改日期'].map((x) => action(x)),
}
const create: MenuItem = {
  label: '新建',
  icon: Plus,
  children: [
    action('文件夹', Folder, 'Ctrl+Shift+N'),
    action('文本文档', FileText),
    { label: '更多格式', children: [action('Markdown'), action('JSON')] },
  ],
}
const basic: MenuItem[] = [
  action('复制', Copy, 'Ctrl+C'),
  action('剪切', Scissors, 'Ctrl+X'),
  { ...action('粘贴', Clipboard, 'Ctrl+V'), disabled: true },
  line,
  { ...action('删除', Trash2, 'Del'), danger: true },
]
const desktop: MenuItem[] = [
  view,
  sort,
  action('刷新', RefreshCw, 'F5'),
  line,
  create,
  line,
  action('显示设置', Monitor),
  { ...action('个性化', Palette), onClick: cycle },
  line,
  action('在终端中打开', SquareTerminal),
  line,
  { label: '显示更多选项', icon: Ellipsis, shortcut: 'Shift+F10', onClick: () => choose(3) },
]
const explorer: MenuItem[] = [
  {
    type: 'toolbar',
    children: [
      action('剪切', Scissors),
      action('复制', Copy),
      action('重命名', PenLine),
      action('共享', Share2),
      action('删除', Trash2),
    ],
  },
  line,
  action('打开', Folder, 'Enter'),
  action('打开方式', FileText),
  line,
  action('属性', Settings, 'Alt+Enter'),
]
const items = computed<MenuItem[]>(
  () =>
    [
      desktop,
      explorer,
      basic,
      [view, sort, create],
      basic,
      Array.from({ length: 48 }, (_, i) => action('项目 ' + (i + 1))),
    ][mode.value]!,
)
function launch(event: MouseEvent | KeyboardEvent, name?: string) {
  if (name && mode.value !== 4) mode.value = 1
  const background = !name && (mode.value === 4 || mode.value === 1)
  open({
    event,
    file: name,
    items: background ? [sort, action('刷新', RefreshCw, 'F5')] : items.value,
    theme: theme.value,
    customClass: 'demo-menu',
  })
}
function choose(n: number) {
  mode.value = n
  close()
  if (n === 4) return
  const h = [320, 200, 160, 120, 0, 540][n]!
  launch(
    new MouseEvent('contextmenu', {
      clientX: Math.max(6, innerWidth / 2 - 142),
      clientY: Math.max(6, (innerHeight - h) / 2 - 12),
      button: 2,
    }),
    n === 1 ? files[1][0] : undefined,
  )
}
function cycle() {
  theme.value = themes[(themes.indexOf(theme.value) + 1) % 3]!
  choose(mode.value)
}
function docs(code: boolean) {
  close()
  source.value = code
  dialog.value?.showModal()
}
onMounted(() => choose(0))
</script>
<template>
  <main :data-mode="theme">
    <Wallpaper />
    <header>
      <strong
        ><span class="brand"><MousePointer2 :size="20" fill="white" /></span>Vue Context
        Menu</strong
      >
      <nav>
        <button @click="docs(false)"><BookOpen />使用文档</button
        ><button @click="docs(true)"><CodeXml />示例代码</button>
        <button :aria-label="themeNames[theme]" :title="themeNames[theme]" @click="cycle">
          <component :is="theme === 'auto' ? Monitor : theme === 'light' ? Sun : Moon" /><span>{{
            themeNames[theme]
          }}</span>
        </button>
      </nav>
    </header>
    <section
      tabindex="0"
      aria-label="右键菜单演示"
      @contextmenu.prevent="launch($event)"
      @keydown.shift.f10.prevent="mode === 4 ? launch($event) : choose(mode)"
    >
      <div v-if="mode === 4" class="files">
        <h2>项目文件</h2>
        <p>右键点击一行以操作对应文件</p>
        <button
          v-for="([name, icon], i) in files.slice(1, 4)"
          :key="name"
          @contextmenu.stop.prevent="launch($event, name)"
          @keydown.shift.f10.stop.prevent="launch($event, name)"
          @click="launch($event, name)"
        >
          <component :is="icon" />{{ name
          }}<small>{{ ['文件夹', 'PNG 图像', '文本文档'][i] }}</small>
        </button>
      </div>
      <aside
        v-else-if="iconsVisible"
        :style="{ '--size': grid === '大图标' ? '54px' : grid === '小图标' ? '30px' : '42px' }"
      >
        <button
          v-for="([name, icon], i) in files"
          :key="name"
          @contextmenu.stop.prevent="launch($event, name)"
          @keydown.shift.f10.stop.prevent="launch($event, name)"
          @click.stop="launch($event, name)"
        >
          <component :is="icon" :class="'file' + i" />{{ name }}
        </button>
      </aside>
    </section>
    <output v-if="message"><Check />{{ message }}</output>
    <footer>
      <div class="hint"><Mouse />右键点击桌面或文件</div>
      <div class="switcher">
        <button
          v-for="([name, icon], i) in examples"
          :key="name"
          :aria-pressed="mode === i"
          @click="choose(i)"
        >
          <component :is="icon" />{{ name }}
        </button>
      </div>
      <button class="show" @click="mode === 4 ? launch($event) : choose(mode)">
        <MousePointer2 />打开菜单
      </button>
    </footer>
    <dialog ref="dialog">
      <button class="exit" aria-label="关闭" @click="dialog?.close()"><X /></button>
      <h2>{{ source ? '示例代码' : '使用文档' }}</h2>
      <template v-if="!source"
        ><p>安装并在 main.ts 注册插件，右键点击绑定了指令的元素即可打开菜单。</p>
        <pre>pnpm add vue3-contextmenu</pre>
        <pre>
import menu from 'vue3-contextmenu'
import 'vue3-contextmenu/style.css'

app.use(menu)</pre>
        <p>
          使用 ↑ ↓ 移动，→ 展开子菜单，← 返回，Enter 选择，Esc 退出当前层。聚焦触发区域后按 Shift +
          F10 打开。
        </p>
        <p>
          主题支持 auto、light 和 dark。修改 --vcm-background、--vcm-color 和 --vcm-item-height
          可定制外观。
        </p>
        <button @click="source = true"><CodeXml />查看调用方式</button></template
      >
      <template v-else>
        <h3>指令式</h3>
        <pre>&lt;div v-contextmenu="items"&gt;右键点击&lt;/div&gt;</pre>
        <h3>函数式</h3>
        <pre>
import { useContextMenu } from 'vue3-contextmenu'

const { open } = useContextMenu()
const items = [
  { label: '查看', children: [{ label: '大图标' }] },
  { type: 'separator' },
  { label: '刷新', onClick: () =&gt; location.reload() }
]

function show(event) {
  open({ event, items, theme: 'auto' })
}</pre>
        <h3>组件式</h3>
        <pre>
&lt;div v-contextmenu="{ name: 'demo' }"&gt;右键&lt;/div&gt;
&lt;ContextMenu name="demo"&gt;
  &lt;ContextMenuItem&gt;复制&lt;/ContextMenuItem&gt;
&lt;/ContextMenu&gt;</pre>
      </template>
    </dialog>
  </main>
</template>
