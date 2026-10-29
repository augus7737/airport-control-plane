# 机场控制台 · 动效与交互反馈评审（2026-10-26）

评审角色：动效/交互只读评审（critic-motion）。方法遵循 ui-taste audit/polish/overdrive 手册。范围：`public/styles/**`、`public/js/**`（vendor 除外）。严格只读，未改任何产品代码。

用户痛点"**动画这些的也没有**"的准确诊断：不是零动画——全站有 21 处 transition/animation 声明，但覆盖面极窄且**唯一的全局入场动画（fade-up）在每次重渲染时重放**，产生"闪跳"。体感上等于：该动的没动（按压、开合、状态切换全是瞬间跳变），不该反复动的在反复动（整页重淡入）。

---

## 0. 现状盘点：动效覆盖面统计

对 `public/styles/` 全量 grep `transition|animation|@keyframes`，共 **21 处命中，集中在 8 个文件**：

| 有动效 | 位置 | 内容 |
|---|---|---|
| layout.css | :239-243, 658-671 | `.button` 160ms 过渡；初始加载 spinner 720ms |
| primitives.css | :404, 503-506, 630-632, 1167-1181 | 表格动作按钮、compact-action-item、hover 面板 140ms 淡入、`.fade-up` 560ms 入场 |
| terminal.css | :151-155, 190-194, 252-256 | mode-chip / node-card / run-item 160ms（全站覆盖最好的一页） |
| tasks.css | :344-365, 557-561 | 任务按钮 `is-loading` 脉冲 0.95s + reduced-motion 局部关闭 |
| overview.css :360 / providers.css :227 / login.css :194 | 快捷卡、区域 chip、登录输入框 160ms |

**零动效文件**：metrics.css、node-detail.css、releases.css、access-users.css、proxy-profiles.css、shell.css、pages/tokens.css。
**tokens.css 无任何 motion token**——时长（140/160/560/720/950ms）全部硬编码散落。
**全仓 `:active` 命中数：0**（按压反馈完全缺失）。**toast 系统：不存在**。**骨架屏：不存在**。
**prefers-reduced-motion：已尊重**（base.css:63-71 全局 kill switch，tasks.css:557、login.css:290 局部补充）——这是现有动效层做得最对的一点，新增动画会自动被它接管。

`.fade-up`（primitives.css:1167）被 **44 处** JS 模板引用：sidebar/topbar/page-hero（shell-template.js:75/102/157）+ 每个页面的每个顶层 section（nodes-page.js:59/178/257、tasks-page.js:720、metrics-page.js:436/448 等）。

---

## 1. 按影响排序的发现清单

### M1 · Critical：fade-up 在每次 `renderCurrentContent()` 重放 → 整页"闪跳"
- 证据：`page-render-runtime.js:47-108`（`pageContent.innerHTML = render…` 全量替换）；`renderCurrentContent` 全仓 **139 处调用**。触发面包括：
  - 节点搜索每 260ms 防抖后整页重渲染：`nodes-page.js:302-310`；
  - 任务中心 15s 轮询（`tasks-page-actions.js:1` `TASK_POLL_INTERVAL_MS=15_000`，:296-308），数据一变即 `rerender()`（:263-265）→ 列表整块重淡入；
  - 终端轮询签名变化即整页重渲染：`terminal-page-actions.js:100-103`；
  - 监控页 60s 自动刷新同样整页重渲染：`metrics-page.js:551-557`；
  - 任何 CRUD/筛选/选中行操作（139 处调用几乎都是）。
- 后果：输入框打字停顿 260ms 后整页（含正在输入的筛选面板本身）重新 560ms 淡入上移；15s 轮询时列表"跳一下"。这是用户感知"动画很怪/没有动画"的第一元凶。
- 最小修正：入场动画只属于**首帧**。在 `renderCurrentContent()` 首次执行后给 `#page-content` 打 `data-rendered="1"`；CSS 改为 `#page-content:not([data-rendered]) .fade-up { animation: fadeUp 560ms ease both; }`。一行 CSS 选择器 + 一行 JS，不动任何渲染逻辑。

### M2 · High：全站无按压反馈（`:active` 为零）
- 证据：`public/styles/` grep `:active` 无命中；`.button` 只有 hover（layout.css:270-292）与 transition（:239-243）。点击任何按钮，下压瞬间无任何视觉响应，只有松手后的重渲染。
- 最小修正：layout.css 补 `.button:active:not(:disabled) { transform: translateY(1px) scale(0.985); }`，primitives.css:404 的表格动作按钮同理。纯 CSS，零风险。

### M3 · High：侧栏导航项完全没有 hover 态
- 证据：layout.css:102-119 `.nav-item` 只有 `.active`，无 `:hover`/`:focus` 规则（全仓 grep `nav-item:hover` 零命中）。16 页互跳的主导航，鼠标划过毫无反馈。
- 最小修正：`.nav-item { transition: background 160ms ease, border-color 160ms ease; } .nav-item:hover { background: var(--surface-hover); border-color: color-mix(in srgb, var(--cyan) 14%, transparent); }`。

### M4 · High：modal/抽屉开合是 `display:none↔flex` 瞬间跳变
- 证据：primitives.css:874-888（`.modal-backdrop{display:none}` / `.open{display:flex}`）；JS 只切 class：`node-asset-modals.js:320-324`、`provisioning-modals.js:246/328`。抽屉从右侧弹出（:879 `justify-content:flex-end`）但没有任何滑入/淡入，关闭同理。
- 有利条件：modal 骨架在 shell 里**只渲染一次**（page-render-runtime.js:117/180-183），不在 `#page-content` 重渲染范围内——给它加动画不会被重渲染打断，是全站最适合放"容器转场"的地方。
- 最小修正：`.modal-backdrop { opacity:0; visibility:hidden; transition: opacity 180ms ease, visibility 0s 180ms; } .modal-backdrop.open { opacity:1; visibility:visible; transition: opacity 180ms ease; } .modal { transform: translateX(24px); transition: transform 220ms cubic-bezier(.2,.8,.2,1); } .modal-backdrop.open .modal { transform: none; }`。display 动画（`transition-behavior: allow-discrete` + `@starting-style`）在 Chrome/Edge/Safari 17.4+ 可用，可作增强，但上面的 visibility 方案零依赖即可用。

### M5 · High：成功/错误消息条瞬间出现、瞬间消失
- 证据：primitives.css:73-97 `.message/.message.success/.error/.info` 无任何 transition/animation；消息由重渲染插入/移除（如 tasks-page-actions.js:236-244 刷新成功/失败文案）。操作完成的最关键反馈没有"出现过"的过程。
- 最小修正：`.message { animation: fadeUp 240ms ease both; }`（复用现有 keyframes，缩短时长）。消息节点是瞬态新节点，重放无害——这类"瞬态反馈动画"与 M1 的"结构性入场动画"要区别对待（见 §2）。

### M6 · Medium：表格行 hover / 选中态跳变
- 证据：primitives.css:202-204 `tbody tr:hover` 无 transition；tasks.css:314-320 `.task-row-selected` 背景+inset 阴影瞬间切换；access-users.css:295 `tr.is-selected` 同理。
- 最小修正：`.table-shell td, .table-shell th { transition: background 140ms ease, box-shadow 140ms ease; }`。hover 过渡在重渲染后天然正常（新节点从基态开始），安全。

### M7 · Medium：任务详情栏出现 = 整表布局瞬移
- 证据：tasks.css:158-168 `.tasks-workspace` 选中一行后 `grid-template-columns` 从 1fr 跳到 `1.52fr 0.78fr`，表格横向压缩 + 右栏出现全部瞬间完成；JS 还伴随 `scrollIntoView({block:"nearest"})` 无 behavior（tasks-page-actions.js:170/180）。
- 最小修正：`grid-template-columns` 在现代浏览器可插值：`.tasks-workspace { transition: grid-template-columns 240ms ease; }` + 右栏 `.tasks-detail-rail { animation: fadeUp 240ms ease both; }`；两处 scrollIntoView 补 `behavior:"smooth"`（与 terminal-page-actions.js:153、access-users-page.js:203-213 对齐）。

### M8 · Medium：所有 details/summary 展开收起无过渡
- 证据：发布中心"逐节点"选择区 releases.css:150-170（"展开/收起"文案切换，内容瞬间出现）；行菜单 primitives.css:432-445 `.node-row-menu-panel`（瞬间弹出）；主题菜单（shell-template.js:107）；资产编辑器高级选项 primitives.css:1082-1097。
- 最小修正：面板类给入场：`.node-row-menu[open] .node-row-menu-panel { animation: fadeUp 160ms ease both; }`。details 内容高度动画需 `interpolate-size: allow-keywords` + `::details-content`（Chrome 129+），可作渐进增强；入场淡入已能消除 80% 的突兀感。

### M9 · Medium：输入框聚焦无过渡（与登录页不一致）
- 证据：primitives.css:16-45 `.field input/select/textarea` focus 时 border+box-shadow 瞬间切换、无 transition；而 login.css:194-198 的输入框有 160ms——同一产品两种手感。
- 最小修正：`.field input, .field select, .field textarea { transition: border-color 160ms ease, box-shadow 160ms ease, background 160ms ease; }`。

### M10 · Medium：统计条/国家条宽度跳变（重渲染架构直接杀死连续性动画）
- 证据：overview-page.js:239、routes-page.js:221/246 以内联 `style="width:…%"` 生成 `.stat-rail span`/`.country-bar span`（primitives.css:627-641、859-872）。节点每次重渲染都是全新的，`transition: width` 加了也不会触发（没有旧值可插值）。
- 最小修正（分两步）：CSS 先加 `.stat-rail span, .country-bar span { transition: width 400ms ease; }`（对"属性补丁"路径生效）；轮询刷新路径改为只更新 `span.style.width` 而不重建节点——见 §2 规则 3。

### M11 · Low：地址联想面板 `hidden` 瞬间显隐
- 证据：location-suggestions.js:571-603（`panel.hidden = true/false`），无动画。
- 最小修正：`.location-suggestions:not([hidden]) { animation: fadeUp 140ms ease both; }`。

### M12 · Low：复制成功只有文案替换，无微反馈
- 证据：tokens-page.js:166-188（按钮文字换"已复制令牌"1.6s 后换回）、provisioning-modals.js:268-300、node-shell-bindings.js:156-161。文字突变无过渡，且若期间发生重渲染，定时器会写回已被替换的旧节点（潜在错乱）。
- 最小修正：给按钮加一次性 `.is-copied` 类 + `transition: background/color 160ms`；文案回写前检查 `button.isConnected`。

### M13 · Low：会话状态点、disabled 态切换无过渡
- 证据：layout.css:349-384 `.session-indicator-dot` 颜色瞬间切换；layout.css:306-312 disabled `opacity:1; transform:none` 瞬间生效。
- 最小修正：dot 加 `transition: background 200ms ease, box-shadow 200ms ease`；pending 态可加 1.2s 呼吸脉冲（复用 tasks-action-pulse 思路），明确"正在校验"。

### M14 · Low：无 motion token，时长散落不一致
- 证据：styles/tokens.css grep `duration|ease|motion` 零命中；现有硬编码 140/160/560/720/950ms 五种。
- 最小修正：tokens.css 增 `--motion-fast:140ms; --motion-base:180ms; --motion-slow:280ms; --ease-out:cubic-bezier(.2,.8,.2,1);`，新改动统一引用，旧值不强制迁移。

### M15 · Info：加载/空态体系只有"首屏 spinner"
- 证据：layout.css:643-671 `.page-loading` 仅在 `renderPage()` hydrate 期间出现（page-render-runtime.js:121-127）；列表刷新（非首屏）无骨架、无局部 spinner（metrics 采集按钮只 disabled：metrics-page.js:295）；`.empty`（primitives.css:319-325）静态无入场。任务页 `is-loading` 脉冲（tasks.css:344-365）是全站唯一按钮级加载态——好样板，应推广。
- 最小修正：把 `.task-action-button.is-loading::after` 脉冲提为通用 `.button.is-loading::after`；刷新时给表格容器加 0.4s 的 `opacity: .72` 过渡（属性类，不重建节点）。

### M16 · Info：页面导航 = 整页刷新，无转场（架构事实，非缺陷）
- 证据：shell-template.js:26 导航是普通 `<a href>`，16 个独立 HTML；每次切页浏览器全量重载。
- 机会（非必改）：MPA View Transitions——各 HTML 加 `<meta name="view-transition" content="same-origin">` + 对 `.sidebar/.topbar` 标 `::view-transition-old/new(root)` 淡入。零构建链、零 JS，Chrome/Edge/Safari 17.4+ 生效，其余浏览器无感回退。放"方向种子 3"，不建议作为基线。

---

## 2. 适配整页重渲染架构的动效策略（本项目必须先读这节）

架构事实：`renderPage()` 换整个 `#app`（page-render-runtime.js:117），`renderCurrentContent()` 换整个 `#page-content`（:57-85），139 处调用。任何"依赖旧节点存在"的动画在此都会失效或重放。按动画与重渲染的关系分四类处理：

**规则 1 — 结构性入场动画：只允许播一次。**
`.fade-up` 这类挂在 section 上的入场，必须用首帧门控（M1 的 `data-rendered` 方案）。判断标准：动画对象是"页面骨架的一部分"（section、卡片、表格）→ 首帧专属。

**规则 2 — 状态反馈动画：放心用 CSS，重放无害。**
消息条（M5）、复制确认（M12）、加载脉冲（M15）、hover 面板（primitives.css:630）——这些节点本身就是瞬态/交互态，新节点从基态开始播入场是正确语义。全部放 CSS，不需要 JS。

**规则 3 — 连续性动画（值变化要插值）：必须保留 DOM，只对轮询路径做属性补丁。**
统计条宽度（M10）、图表（echarts 每次重渲染会重播入场动画）、选中行高亮迁移——innerHTML 重建后没有"旧值"，transition 无从谈起。方案不是放弃 innerHTML，而是**区分两条刷新路径**：
- 用户操作（点击/提交/筛选）→ 维持现状全量重渲染（配合规则 1 后不再闪）；
- 定时轮询（tasks 15s / terminal / metrics 60s）→ 数据签名已存在（tasks-page-actions.js:211-217 `taskPoolSignature`），在签名 diff 的字段上只写 `el.style.width` / `el.textContent`，不重建节点。先从 `.stat-rail`、topbar chips（`#service-state`、`#nav-node-count`，page-render-runtime.js:48-49 已经是这么做的——照抄这个模式）开始，收益最大成本最小。

**规则 4 — 容器转场（modal/抽屉/菜单）：优先挂在 shell 层稳定 DOM 上。**
modal 骨架每页只渲染一次（不在 `#page-content` 内），是全站唯一"天然 SPA"的区域——M4 的抽屉动画、主题菜单动画放这里最安全。`#page-content` 内部的 details（M8）只能做入场动画，退出动画在重渲染架构下放弃（不追求对称）。

**通用约束**：新动画只碰 `transform/opacity`（现有 fadeUp/hover 已符合；M7 的 grid-template-columns 是唯一例外，属布局动画，仅在任务页局部、时长压到 240ms 内可接受）；全部自动被 base.css:63-71 的 reduced-motion kill switch 接管，无需逐条处理；时长收敛到 M14 的 token。

---

## 3. 动效方向种子（性格 × 成本，贴合无框架/无构建链）

**A · 克制功能型（推荐基线）**——"控制台不打扰操作"。
内容：M1 首帧门控 + M2 按压 + M3 导航 hover + M9 聚焦过渡 + M5 消息淡入 + M6 行 hover 过渡。
性格：安静、可信、每次操作有落点；成本：约 2 小时，纯 CSS + 1 个 JS 标志位，零新依赖。修完 M1 后用户"没有动画"的抱怨会先变成"不闪了"，这是信任重建。

**B · 流畅反馈型（A 之上加一层）**——"每个状态变化都有过程"。
内容：+ M4 抽屉开合、M7 任务栏布局过渡与平滑滚动统一、M8 details 入场、M10 轮询属性补丁让统计条会"长"、M12 复制微确认、M15 加载脉冲推广为通用按钮态。
性格：工具感强、响应灵敏，像 Linear/Raycast 的功能面；成本：约半天，全部原生 CSS/小段 JS，无框架假设。

**C · 氛围光效型（选做，控制范围）**——"运行中的系统有呼吸感"。
内容：+ M13 pending 状态点呼吸、在途任务行左侧 2px 渐变进度微光、M16 MPA View Transitions 页面转场、hero 光晕 8s 极缓漂移。
性格：控制室氛围，适合"机场"主题；成本：1 天+，风险是干扰读表——只允许给"在途/等待"这类真实运行态发光，静态数据不动。建议 B 落地并观察一周后再评估，且必须验证 reduced-motion 下全部熄灭（现有 kill switch 已覆盖）。

---

## 4. 无法运行的检查（如实声明）

本次为源码级评审，未启动浏览器实测帧率与动画回放；M1 的重放行为由渲染路径代码（innerHTML 全量替换 + class 在模板字符串中）推断，置信度高但建议以一次手动验证收尾：节点页搜索框输入→停顿，观察整页是否重新淡入。

---

## 5. 专项诊断：节点终端 shell.html "下拉/滚动时怪"（2026-10-29，只诊断未改码）

取证源：lead 的 `shots/shell-1440x900.json`（state1 打开后 / state2 预设命令+Enter×12 后 / state3 滚轮上滚 5×-240 后；`scripts/ui-shell-inspect.mjs` 流程已核对，页面带 `auto_open_shell=1`）。minified vendor 代码用只读脚本提取（`scratch/motion-critic/xterm-extract.js`）。

**关键实测**：三态中 `hint` 均为"请先打开 Web Shell…"、`legacyScreen.text` 均为占位文案 → **捕获时会话根本没进入可写状态**，终端里只有 3 行占位文本；`viewport` 三态 `scrollTop:0, scrollHeight===clientHeight(546)`；state2→state3 所有几何完全不变（滚轮事件被吞掉后无任何可见后果）；state1→state2 `docScrollH 1202→1262(+60)`、终端卡 `y 496→542(+46)`、xterm 宿主 `h 528→570(+42)`、`rows.kids 25→26`、`.xterm-screen w 609→708(+99)`。

### S1 · Critical："回滚缓冲区没生效"是误诊——滚轮在无 scrollback 时被 xterm 转成方向键注入并被 preventDefault
- 现象：终端内滚轮上滚，终端不滚、页面也不滚。
- 实测：5×deltaY=-240 后 `scrollTop` 仍 0，`scrollHeight===clientHeight`。
- 根因链：
  1. `scrollback:5000`（node-shell-terminal-view.js:84）本身没被 CSS 误伤——vendor xterm.css:115-117 `.xterm-scroll-area{visibility:hidden}` 是正常 spacer，项目 CSS 对 xterm 的全部覆盖只在 shell.css:89-117（display/border-radius/inset-inline），没碰 overflow/height on scroll-area。
  2. xterm 的 `Buffer.hasScrollback = _hasScrollback && lines.maxLength > rows`（vendor xterm.js，`get hasScrollback(){return this._hasScrollback&&this.lines.maxLength>this._rows}`）。输出只有占位 3 行 < 25 行屏 → `hasScrollback=false` → scroll 区高度=rows×行高=clientHeight，`scrollHeight===clientHeight` 是**正确行为**：根本没有可回滚内容。
  3. 真正"怪"的在 vendor xterm.js `bindMouse` 的 wheel 监听（提取片段：`if(!this.buffer.hasScrollback){const t=this.viewport.getLinesScrolled(e); if(0===t)return; const i=ESC+…("A":"B"); … this.coreService.triggerDataEvent(s,!0), this.cancel(e,!0)}`）：**无 scrollback 时滚轮被转成 ↑/↓ 方向键发给 shell 并 preventDefault**。本次会话不可写，键被输入队列丢弃（node-shell-runtime.js:46-48 → input-queue），于是滚轮"什么都没发生"且页面也不滚；在可写的真实会话里，滚轮上滚=悄悄翻 bash 历史，这就是用户说的"怪怪的"。`-240px×5 ≈ 每次 12 行 × 5 ≈ 60 次方向键`。
- 建议修法：用公开 API `terminal.attachCustomWheelEventHandler`（vendor xterm.js 已含该 API，public Terminal 有 `attachCustomWheelEventHandler`）：读 `.xterm-viewport` 的 `scrollHeight>clientHeight`（公开 DOM，可靠），false 时 return false 放行给页面滚动。约 5 行 JS，在 ensureTerminal（node-shell-terminal-view.js:107 后）挂载。

### S2 · High：瞬态消息条插在定高终端卡上方 → 每次操作整页回流、终端卡被推下 46px
- 现象/实测：state1→state2 `docScrollH +60`、终端卡 `y +46`。
- 根因：取证脚本 line 77 点的预设按钮走 node-shell-bindings.js:35-72——无论成功（:58-62 `已将"…"发送到…`）还是未就绪报错（:43-47），都设置 `appState.nodeTerminal.message` 并 `patchNodeShellDom()`；patchDom 把 `.message` div 写进 `#node-terminal-message`（node-shell-terminal-view.js:232-238 → terminal-page.js:450-456），位置紧贴 `.single-terminal-window` 上方。`.message` 占流内 ~61px（padding 12×2 + border 2 + 14px×1.5 行高 + margin-top 14，layout.css .button 同族 token；实测 +60 吻合），出现/消失都会把下方定高终端卡整体平移。消息消失（下一次 patch 清空）时再跳回来——来回下拉时"画面跳动"。
- 建议修法：给 `#node-terminal-message` 槽位在会话存在时保留 `min-height`（约 61px），或把消息改成绝对定位 overlay 挂在终端卡头部下方；不要让它参与文档流高度。

### S3 · High：xterm 宿主被 CSS 改成 content-height → 定高窗口内"棘轮式"增高、行/列重排、底部裁切
- 实测：xterm 宿主 `h 528→570(+42)`，rows `25→26`，`.xterm-screen w 609→708(+99)`；窗口 `.single-terminal-window` 恒 558（clamp(360px,62vh,620px)，shell.css:74-77）。
- 根因：shell.css:79-82 `body[data-page="shell"] .single-terminal-window .terminal-screen { min-height:0; height:auto }`——该元素同时带 `terminal-screen terminal-screen-xterm` 两个 class（terminal-page.js:466），shell.css:79 的特异度 (0,3,1) **压过** shell.css:93 `.terminal-screen-xterm { height:100% }` 的 (0,2,1) → xterm 宿主高度按内容（rows×行高）而非容器；每次 `renderViewport` 都 `fitAddon.fit()`（node-shell-terminal-view.js:170），fit 由宿主测行数 → 行数决定内容高 → 宿主更高 → 下次 fit 更多行：单向棘轮。宿主超出定高窗口（terminal.css:430-438 `overflow:hidden`）后底部 ~46px 被裁（末行/光标行可能被切），且 cols 也重算（screen 宽 +99px）导致已写内容重新折行——视觉上的"内容自己重排"。
- 建议修法：把 shell.css:93 的选择器提权为 `.terminal-screen.terminal-screen-xterm { height:100% }`（或从 :79 的 selector 里排除 `-xterm`）；`fit()` 只在 ResizeObserver/窗口 resize 去抖后调用，从 renderViewport 移除。

### S4 · Medium：打开/关闭会话走 `renderCurrentContent()` → 终端整块 fade-up 重放 + xterm 销毁重建
- 根因：node-shell-bindings.js:93（open 成功）/:104（open 失败）/:154（close）调 `renderCurrentContent()` → `#page-content` 全量 innerHTML 重建（page-render-runtime.js:57-85）→ `.workspace fade-up`（terminal-page.js:417）重放 560ms 入场（=M1 病在 shell 页的实例）；新宿主节点使 `ensureTerminal()` 走 dispose+`new Terminal()`（node-shell-terminal-view.js:67-74,100-107），已有输出整段重写、任何回滚位置清零。
- 建议修法：这三处只改按钮 disabled/文案/状态徽标，`patchDom` 已全部覆盖（node-shell-terminal-view.js:181-272），可直接替换为 `patchNodeShellDom(true)`；配合 motion.md M1 的首帧门控。

### S5 · Low：空滚动条槽（异常 3）是 vendor 默认，不建议改 overflow 值
- 根因：xterm.css:93-103 `.xterm-viewport { overflow-y: scroll }`——xterm 为防 scrollback 出现瞬间的横向 reflow 故意恒占槽；项目只覆写 border-radius（shell.css:105-107）。
- 建议修法：保持 `scroll`，只美化槽：`body[data-page="shell"] .xterm-viewport::-webkit-scrollbar{width:10px}` + thumb 用 `--line-strong` 半透明；改成 `auto` 会在越过一屏瞬间发生列宽跳变，得不偿失。

### S6 · Low：滚动时 sticky aside 顶进 sticky topbar 底下
- 根因：shell.css:69-72 aside 首面板 `sticky top: var(--sp-4)`(16px)，而 topbar sticky 高 ~53px 且半透明（layout.css:221-234，z-index:40）→ 页面滚动时会话面板顶部藏在毛玻璃 topbar 下。
- 建议修法：`top` 改为 topbar 高度 + 间距（~64px），与任务页 `top:132px`（tasks.css:181-182）同理。

### 结论一句话
"下拉怪"不是 scrollback 配置失效：是**①无 scrollback 时 xterm 把滚轮吞成方向键（页面和终端都不滚）**、**②瞬态消息条把定高终端卡推下 ~46px**、**③xterm 宿主被 height:auto 棘轮式撑高导致裁切与重排**三件事叠加；S1 一个 `attachCustomWheelEventHandler` 就能让页面滚动恢复如常，S2+S3 消掉跳动，S4 顺带消掉整块重淡入。

