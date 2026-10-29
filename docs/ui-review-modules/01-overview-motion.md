# 总览页（overview）动效/交互反馈/状态会审 — critic-motion

- 日期：2026-10-29（HEAD=6367bcc；含 040c7f9 shell 三连修与 settings 页）
- 方法：Edge headless + CDP 实测（1440×900 与 390×844 mobile:true），只诊断，未改任何 src。脚本：`scratch/motion-critic/overview-inspect.mjs` / `-inspect2.mjs` / `-inspect3.mjs`；数据：`scratch/motion-critic/overview-shot{,2,3}.json`。
- 事实修正：仓库无 `public/overview.html`，`/overview.html` 实测 **404**；总览 = `public/index.html`（路由 `/`）。下文行号均为本次 HEAD。

## ⚠️ 取证方法警告（写给全组）

**Headless Edge 默认 `prefers-reduced-motion: reduce`**（实测 `matchMedia(...).matches === true`，`overview-shot.json defaultMediaReduce`）。不显式覆盖时全站 transition-duration 实测 **0.01ms**、hover/active 过渡"消失"，极易误诊成"控件没有过渡"。所有 CDP 取证必须先：

```js
await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
```

本文所有数值均在 no-preference 覆盖后测得。lead 汇总上轮 shell 结论时如引用过 0.01ms 数值，需要按此复核。

## 发现清单

### M1 [P1] 总览页没有任何刷新机制：无轮询、无刷新按钮、无"数据截至"时间戳
- 现象：页面加载后所有数字/状态卡永不更新；服务端巡检调度器每轮改变节点状态后，总览显示持续过期；用户没有任何手段（除 F5）获取新数据，也无法判断数据新旧。
- 实测：页面 + 顶栏全部 button/a 文本中 `刷新|更新|reload` 匹配 = **0 个**；`hasUpdatedAt=false`；chips 仅 5 个静态项（`overview-shot.json refreshAffordances`）。代码：`public/app.js` 全文无 `setInterval`（grep 0 命中）——tasks/metrics/terminal 都有轮询，overview 没有；`hydrateRuntimeStore()` 只在 `renderPage()` 首帧执行一次（page-render-runtime.js:142）。顶栏 `#service-state` 无更新方（IA 会审 I5/F6 同罪，那边从信息架构角度记录，此条从状态反馈角度补充）。
- 建议：最小方案 = 顶栏加"刷新"icon 按钮（调 `renderCurrentContent()` 前的 hydrate，配 fb-toast 成功/失败反馈）+ 页头右侧 `更新于 HH:mm` 静态文本；进阶 = 复用 motion.md §2 规则 3 的"签名 diff + 属性补丁"轮询（30–60s），数据变才动、动时有 M4 的过渡承接。**注意**：加轮询必须先保住首帧门控语义（gate 已保证重渲染不重放 fade-up，见 M8）。

### M2 [P1] `table-action-primary` 的 hover 反馈近乎不可见（同族控件方言不一致）
- 现象：总览"待处理节点"卡里的「终端」主操作 hover 时背景仅从 rgba(0,122,255,**0.10**) → rgba(0,122,255,**0.12**)（Δα=0.02，肉眼不可分辨），无位移、无边框变化；而同一行旁边的 `table-action-pill` hover 是灰底 0.12 + 边框加粗 + 文字变 accent，清晰可见。主操作的反馈反而比次操作弱。
- 实测（v3 clean probe，hitTest=true）：base bg `rgba(0,122,255,0.1)` → hover bg `rgba(0,122,255,0.12)`，transform `none→none`；pill：`rgb(255,255,255)` → `rgba(120,120,128,0.12)`。
- 根因：`primitives.css:428-431` base `background: var(--accent-soft)`（light 主题 = rgba(0,122,255,0.10)，`tokens.css:157`）；`primitives.css:504-506` `:hover { background: var(--surface-selected) }`（light = rgba(0,122,255,**0.12**)，`tokens.css:143`）——两个 token 在浅色主题下几乎同色（深色 0.16→0.22 也仅 Δα0.06）。
- 建议：`:hover` 改为 `background: color-mix(in srgb, var(--accent) 18%, transparent)` 或叠加 `border-color: var(--accent)`；保持按压 spring（现有 `:active scale(0.96)` 实测生效，见 M8）。一并收敛 `.table-action-*` 三件套方言（与挂账 F4 同类问题）。

### M3 [P2] `table-action-inline`（「查看详情」文字链接）hover 变色无过渡、按压零反馈
- 现象：总览注意力行与预览表里的「查看详情」hover 时颜色 muted→accent **瞬移**（无过渡），按压无任何 :active 状态；相邻的终端/pill 按钮都有 150ms spring——同一行动作组内反馈强度断层。
- 实测：computed `transitionProperty: all / transitionDuration: 0s`；press 时 `matches(':active')=true` 但 transform/背景均无变化（v3 `clean[2]`）。
- 根因：`public/styles/pages/overview.css:313-322` 只定义了 hover/focus-visible 的 `color` 切换，无 `transition`、无 `:active` 规则；nodes.css:429-437 同款。
- 建议：给基类补 `transition: color var(--t-fast) var(--ease-apple)`；可选 underline 淡入。一行 CSS，全站受益（nodes 页共用方言）。

### M4 [P1] 状态变化过渡未实现：统计条宽度与数字变化都是硬切（上轮 M10 未落地）
- 现象：token 创建/节点删除/批量动作后总览 `renderCurrentContent()` 重建，`.stat-rail` 进度条宽度和 `.stat-value` 数字直接跳到新值，没有插值——数据"变了"这件事没有可感知的过程。
- 实测：`.stat-rail span` computed `transitionDuration: 0s / transitionProperty: all`（v2 specs）；源码 `public/styles/layout.css:650-662` 的 `.stat-rail span` 无任何 transition 声明。
- 根因：上轮 motion.md M10（rail 宽度过渡 + 轮询属性补丁）只做了分析未实施；innerHTML 重建后也没有"旧值"可插值。
- 建议：① CSS 先行：`.stat-rail span { transition: width var(--t-base) var(--ease-apple); }`（对"重建但宽度相同"无害，对 M1 落地后的 patch 路径立即生效）；② 若做 M1 轮询，rail 走签名 diff 属性补丁（motion.md §2 规则 3），数字用 textContent 直切可接受（数字滚动动画不在本轮范围）。

### M5 [P2] 移动端导航抽屉开合是裸 `display` 切换，全站唯一无动画的容器转场
- 现象：390×844 下点「菜单」，导航面板瞬间出现/消失——没有淡入、没有滑动；而 modal 抽屉有 opacity 250ms + transform 350ms spring（feedback.css:227-263），toast 有 spring 进出（:149-153），形成明显方言缺口。
- 实测：开合前后 `.sidebar-nav` computed `display: none → grid`；开合瞬间 `getAnimations()` running = 0 条（v3 `drawerBefore/drawerAfter`；`drawerOpening` 探针表达式语法错但 460ms 窗口内 CSS 无任何动画可跑，代码层证实）。
- 根因：`public/styles/primitives.css:1436-1453`（≤720 媒体块）：`.sidebar-nav{display:none}` ↔ `.sidebar.mobile-nav-open .sidebar-nav{display:grid}`，无 animation/transition；`public/app.js:1001-1014` 只切 class 与文案。display 不可动画，节点又无入场动画挂载。
- 建议：给 `.mobile-nav-open .sidebar-nav` 挂 `animation: fbFadeUp var(--t-fast) var(--ease-out)`（复用现有 keyframes，transform-origin: top），关闭侧按 motion.md §2 规则 4 放弃对称退出；关闭需同时补 `aria-expanded`（已有 ✓）。桌面端「菜单」按钮泄漏问题见 IA 会审 I2（layout.css:52 与 .button 层叠事故），修 I2 时勿波及此块。

### M6 [P2] 移动端触控目标系统性偏小
- 现象：390×844 下主要可点元素明显小于 Apple HIG 44pt 底线：动作 pill 42×26、导航项高 38、抽屉「菜单」按钮实测高 30。
- 实测：`.table-action-primary` 4 例全 42×26（v3 mobileActions）；`.nav-item` minH=38（drawerAfter）；`#mobile-nav-toggle` h=30（drawerBefore，≤720 规则 `primitives.css:1431-1434` 写的 min-height:36 被 .button 基线高度压住）。
- 根因：`primitives.css:412` `min-height: 26px` 未按 ≤720 断点抬升；toggle 的 36px 输给层叠（同 I2 家族）。
- 建议：`@media (max-width:720px)` 内给 `.table-action-*` `min-height:36px; padding:0 var(--sp-3)`，`.nav-item` 已 38 可接受（加宽点击区即可）；toggle 高度修复并入 I2。

### M7 [P3] 骨架语言已定义但全站未用；总览加载=spinner 443ms 后整块替换
- 现象：首屏 `正在加载控制台数据…` spinner 实测 443ms（`msToContent`），期间没有任何页面形状占位；空数据与加载中的视觉差异仅靠 fade-up 掩盖。
- 实测：`.page-loading` 出现→`.metrics-grid` 出现耗时 443ms；`fbShimmer` keyframes 存在（`feedback.css:108-116`，`.fb-skeleton` 类）但 `grep -rn fb-skeleton public/js` **0 引用**——机制建好没接线。
- 建议：非紧急。M1 轮询落地后 hydrate 变慢（服务端巡检中）时，给 `.metrics-grid`/`.overview-focus` 加 `.fb-skeleton` 占位卡片（形状级骨架，10 行 CSS/JS），避免二次进入时 spinner→内容的跳变。

## 正向验证（做对了什么，保持）

### M8 ✓ 首帧门控 + 交错 + reduced-motion + spring 契约全部实测达标
- 首帧门控：`page-render-runtime.js:54,133,152-154`（`data-rendered 0→1`，700ms）；门内实测 4 个 section `fbFadeUp` delay **0/40/80/120ms**、dur 400ms（v3 earlyStagger）；门后 `getAnimations()` 无 running 动画、`rendered="1"`——重渲染不重放（旧 M1 已修复）。总览无轮询 → 稳态零闪变；桌面 1440 无横向溢出（scrollW 1425<1440），mobile 390 无溢出（scrollW=390）。
- spring 契约：`.button/.button.primary/.nav-item/.table-action-primary/.table-action-pill` computed transition = `0.15s`（--t-fast）+ transform 通道 `cubic-bezier(0.34,1.56,0.64,1)`（--ease-spring），其余通道 --ease-apple（v2 specs）；按压实测 `.button.primary` hover `translateY(-1px)`+shadow、active `scale(0.96)`；`.nav-item`/`.table-action-pill`/`.table-action-primary` active 全部 `matches(':active')=true` 且 scale 0.96 生效（v3）。
- 可达性：强制 `prefers-reduced-motion: reduce` 重载后 4 个 fade-up `animationName=none`、running 动画 0 条（v1 reducedMotion）——kill switch（base.css）覆盖新加的 fb 层 ✓。
- token 术语提醒：任务简报里的 **`--t-smooth` 不存在**；现行为 `--t-fast/base/slow/page`（tokens.css:106-109）+ `--ease-spring`（:111）。文档与工单请统一命名，避免下个 AI 找不到 token 又造一套。

### 与已修 shell/terminal 页的一致性（⑤）
- 一致 ✓：总览无流内 `.message` 残留（用户动作反馈走 fb-toast，provisioning-modals.js 3 处调用）——与 shell S2 修复后的 toast 方言同源；toast in/out 曲线（fbToastIn --t-base spring / fbToastOut --t-fast --ease-in）全站共用。
- 不一致点名：① 移动端 nav 抽屉裸切换 vs modal 抽屉 350ms spring（M5）；② `table-action-primary`（近零 hover，M2）vs `table-action-pill`（清晰）vs shell 页 `.mode-chip`（spring hover+active 完整，terminal.css:163-169）——同族三页三样，建议并入 F4 方言统一；③ `table-action-inline` 无过渡（M3）。
- shell 页 S1-S6 修复不波及总览（wheel guard/fit 去抖与本页无关）；sticky topbar 偏移语言（shell aside top:64px）总览 aside 未用到（本页 aside 无 sticky），无冲突。

## 验证限制（如实声明）

- headless 无真实触摸事件，移动端 hover 结论以 CSS 规则 + 鼠标模拟近似；`:active` 已用 `matches(':active')` 验证为真实现象。
- 未执行 token 创建/节点删除表单（避免污染共享演示数据），M4 的"变化硬切"由 computed transition=0s + 重建路径代码推断，置信度高；如需铁证可由 lead 在隔离数据上执行一次创建流程，前后采样 rail 宽度。
- M1 的"过期"是定性判断（无时间戳可比对），未做服务端状态变更的等待观测。
