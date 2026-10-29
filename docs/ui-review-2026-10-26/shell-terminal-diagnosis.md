# 节点终端（shell.html）显示怪 · 视觉/布局根因诊断

- 日期：2026-10-29 · critic-visual · 只读诊断（未改任何 src；新增探针 `scripts/ui-shell-inspect-visual.mjs`、`scripts/ui-shell-probe-mini.mjs`，输出 `shots/shell-visual-1440x900.json`，端口 9341/9342 与 lead 的 9336 隔离）
- 输入：lead 的 `shots/shell-1440x900.json`、`shots/shell-390x844.json` + 我的插桩复测（fitLog 挂钩未捕获到调用，但 screen 内联宽度两次变化证明 fit 确实在跑；结论以几何实测为准）

## 发现清单（现象 → 实测 → 根因 → 建议修法）

### S1 · P0 根因之根：shell 页的线上 CSS 包整体缺失终端组件基础规则
- **现象**：终端"黑色岛"没有岛——黑矩形直接漂在页面上，无描边、无圆角裁切、head 无背景发丝线。
- **实测**：元素 `winCls = "terminal-window single-terminal-window shell-xterm-ready"` 但 `computed display = block`；线上 `/dist/styles/shell.css`（60,637 B）grep `.terminal-window{` = 0、`.terminal-screen{flex` = 0。
- **根因**：`scripts/build-web.mjs:17` — shell 页 bundle 只含 `node-detail.css + shell.css`；而 shell 页标记（`public/js/pages/terminal-page.js:457` `class="terminal-window single-terminal-window"`、`:466` `class="terminal-screen terminal-screen-xterm" id="node-shell-terminal"`）依赖 `public/styles/pages/terminal.css:430-438`（flex 列 + `background: var(--terminal-bg)` 黑岛 + `border: 1px solid var(--terminal-line)` + `overflow: hidden`）、`:440-450`（head）、`:469-481`（mono/pre-wrap 岛体）。docs/design-apple.md 的"终端恒深色岛"在 shell 页整套缺勤；黑块其实是 xterm 自带（`public/vendor/xterm/xterm.css` `.xterm-viewport{background-color:#000}` + `node-shell-terminal-view.js:86` theme `background:"#000000"`）。
- **修法**：`build-web.mjs:17` 的 shell 列表补 `public/styles/pages/terminal.css`（或把 terminal-window 族规则上移到 primitives/shared）。这一条同时复活 S2/S6/S8 的地基。

### S2 · P0 窗口定高 + wrap `height:100%` → 内容捅穿窗口 ~36px（发命令后更多）
- **现象**：终端底部内容越出卡片边界；lead 的 state2 里 wrap 570 > window 558。
- **实测**：window 726×558（`shell.css:76` `height: clamp(360px, 62vh, 620px)`，900 视口 → 558）；head 45 + wrap 549 = 594 > 558；xterm 实际渲染 25 行×21px=525 + wrap 上下 padding 24。
- **根因**：block 布局（S1 后果）下 `shell.css:93` `height:100%` 对整窗内容解析，与 head 叠加超出定高；本应救场的 `terminal.css:430-434`（flex + overflow:hidden）缺失。
- **修法**：修 S1 后由 flex 收缩接管（`shell.css:92` `min-height:0` 已备好）；顺手删 `shell.css:93` 的 `height:100%`，让 `.terminal-screen` 的 `flex:1 1 auto`（`terminal.css:470`）单独决定。

### S3 · P0 FitAddon 的 padding 算术对 border-box 父元素失效 → 屏幕宽超可用宽 18px，右侧文字被裁
- **现象**：右侧 1–2 列字符消失；rows 与 screen 同宽同病。
- **实测**：`getComputedStyle(wrap).width = 725.562px`（box-sizing:border-box，含 24px padding）；FitAddon（`public/vendor/xterm/addon-fit.js` minified proposeDimensions）读**父元素** computed w/h，减的却是 **`.xterm` 自身 padding（=0）**与 scrollbar(15) → cols = floor((725-15)/8.4286) = 84 → screen inline `width:708px`；可用 = .xterm 702 − screen 左偏移 12 = 690 → **超 18px**，被 `shell.css:94` `overflow:hidden` 裁掉。rows 同理读 549 未扣 wrap padding。
- **根因**：padding 挂在 fit 不知道的祖先上；FitAddon 设计上只认 `term.element` 的 padding。
- **修法**：把内衬 padding 从 `.terminal-screen-xterm`（`shell.css:91`）移到 `.xterm` 本体（FitAddon 会正确扣减），wrap padding 归零。验证锚点：screen 708 → 应回落到 ≤690。

### S4 · P0 `inset-inline: var(--sp-3) !important` 双重内缩：relative 元素只位移不缩宽
- **现象**：文本从 x=285 起（左 12 空白），止于 x=993（越过 .xterm 右缘 975）；lead 与我两轮复测一致。
- **实测**：screen `{position:relative, left:12px, right:12px, w:708}`；`.xterm` 盒 273..975。
- **根因**：`public/styles/pages/shell.css:114-117`。对 `position:relative`（`xterm.css:112-114`）的 `.xterm-screen`，left+right 同时声明只有 left 生效——整块右移 12px 且宽度不变；与 wrap 已有 padding 叠加成双重内缩。`.xterm-helpers`（`xterm.css:55-63` absolute）则真的被左右各缩 12px，IME/辅助层与屏幕错位。
- **修法**：删除该规则；内衬单一来源（见 S3）。

### S5 · P1 初次 fit 跑在布局稳定前，之后只有 window resize 会再 fit → 列数陈旧、右侧大片死空
- **现象**：lead 的 state1（刚打开）screen w=609（≈72 列，fit 时父宽 ≈622），稳态父宽 725.562；直到预设命令触发轮询重 fit 才跳到 708。
- **实测**：state1 609 vs state2 708，同一容器；`shots/shell-1440x900.json` state1/2。
- **根因**：`public/js/shell/node-shell-terminal-view.js:115-118` 只监听 `window 'resize'`；`:120` 的首次 fit 发生在 `shell-xterm-ready` 切显同帧、页面网格/字体尚未稳定时；容器自身尺寸变化（grid 结算、侧栏 sticky）不会触发重 fit。
- **修法**：`ResizeObserver(wrap)` → debounce fit；首帧后用 `requestAnimationFrame` 二次 fit 兜底。

### S6 · P1 "可交互高亮描边"完全不可见
- **现象**：点进终端后本应出现的 accent 描边没有出现。
- **实测**：`shell.css:84-87` 仅设 `border-color`；元素无 `border-style`（`.terminal-window` 的 `border:1px solid` 在 `terminal.css:435`，S1 缺失）。
- **修法**：修 S1 后自愈；无需改 shell.css。

### S7 · P2 死规则确认
- `.xterm-screen-rows`（`shell.css:110`）在 xterm DOM 中不存在——vendor `xterm.js` grep `xterm-rows` 仅 1 处、`xterm-screen-rows` 0 处。删除即可（lead 猜测 #2 成立）。

### S8 · P2 移动端（390×844）整页横向溢出
- **实测**：`shots/shell-390x844.json`：win w=641（x=41 → 右缘 682 > 390）、winH=1513（layout viewport 被撑宽）。
- **根因**：与 S1 相关——shell 页没有任何 `.workspace` 两列网格规则（`terminal.css:10` 还带 `body[data-page="terminal"]` 前缀，shell 本来就不命中），窄屏下无列塌缩。归视觉/布局修复范围，具体 min-width 链条建议动效/IA 专家复核。

### 备注
- vendor xterm 无版本字符串（minified），API 形态（`_renderService.dimensions.css.cell`）对应 @xterm 5.3+ 时代；fit addon 为官方 0.10 形态。
- 本次 headless（--disable-gpu）走 DOM renderer（`screenCanvas:null`、`.xterm-rows` 存在）；真实浏览器是 canvas renderer，但 canvas 是 `.xterm-screen` 内 absolute 子元素（`xterm.css:116-120`），S3/S4 的位移与裁切同样命中——结论跨渲染器成立。
- 我复测时 state1 已是稳态 708（复测时序比 lead 首轮晚），但 609→708 的变化序列在 lead 数据中完整存在，S5 依据即此。
