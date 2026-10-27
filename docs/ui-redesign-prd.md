# 机场控制台 UI 改版 PRD

- 日期：2026-10-26
- 作者：product（task-5，产品角色）
- 状态：**草案 · 待用户（项目所有者 / 唯一运维用户）拍板 §7 的 5 个决策**
- 输入（全部已定稿，本文不重新发明）：
  - `docs/ui-review-2026-10-26/visual.md`（13 条视觉发现 + 3 个方向种子）
  - `docs/ui-review-2026-10-26/motion.md`（16 条动效发现 + 重渲染架构适配策略 + 3 个方向种子）
  - `docs/ui-review-2026-10-26/ia.md`（19 条 IA 发现，5×P0 + 结构方向：推荐种子 B 列表优先工作台为骨架）
  - `public/preview/index.html` + `direction-a-instrument.html` + `direction-b-ledger.html` + `direction-c-native.html`（三款方向预览，含 token 面板、组件全套、动画演示区、设计契约与硬编码色值自动扫描证明）
  - `docs/current-state-prd.md`（产品定位）、`docs/project-progress.md`（现状与已修项）、`docs/parallel-development.md`（多窗口共享文件约定）
- 约束：本 PRD 不改任何产品代码；落地时 `public/styles/**` 属并行开发手册定义的共享文件，UI 改版必须作为**单窗口串行**进行，其他模块窗口冻结样式层。

---

## 1. 问题定义与用户影响

用户原话：**"目前的 UI 太丑了……这个动画这些的也没有"**。三份评审对这句话给出了可量化的诊断——"丑"、"没有动画"、以及未被用户说出口但同源的"难用"，是三套独立的系统性缺陷，且互相放大。

### 1.1 "丑"的根因：没有系统，只有 16 次即兴（visual.md）

1. **声明的字体从未加载（V-1 · P0）**。`base.css:18` 声明 IBM Plex Sans + Noto Sans SC，`layout.css:525` 等处声明 JetBrains Mono，但 16 个 HTML 入口无一个字体 `<link>`、全仓无 `@font-face`、无任何字体文件。所有排版决策（`-0.04em` 紧排、10px 小标签、半像素字号）都是按不存在的字体度量做的，实际落到 Segoe UI + 微软雅黑 + Consolas——"看起来糙"的第一根因。
2. **默认主题选反（V-2 · P0）**。`theme-bootstrap.js:3` 的 `fallbackPreference = "light"`，而 `:root` 是深色、深色才是被认真设计的一面；浅色靠散落在 14 个页面文件里的 **205 条** `html[data-theme="light"]` 逐组件补丁维持。用户首屏直接落在最弱、穿帮最多的一面（实例：`access-users.css:969` 浅色下错误块是深底）。
3. **token 名存实亡（V-3 · P0）**。token 定义了但没人穿：`--panel-strong` 的色值被复制成字面量 `rgba(19,30,51,…)` 散布 **101 次**，`--line` 家族 78 次，`--cyan` 76 次；`--radius-*` 三个 token 全库仅引用 **3 次**，实际出现 **16 种**圆角值；浅色补丁又引入整套不在 token 里的 Tailwind 色。这是"跨页不一致"的机制性根因——改 token 不会改变任何东西。
4. **无度量学**：32 个字号（含 11.5px 等半像素值、px/rem 两套单位并存，V-5）、27 个间距值（同一 `.panel-body` 六页六种内边距，V-6）、16 个字距值（V-8）；同类组件跨页漂移——按钮高 36/33/38px、`.stat-value` 20/25/18px、状态绿三种值蓝四种值（V-7）。
5. **装饰与任务性格错位（V-4）**：全屏网格 + 双色辉光 + 假 macOS 红绿灯 + 无差别渐变玻璃 + backdrop-filter，每个容器都在发光悬浮，真正要突出的状态反而被淹没。中文标签被 10px + 宽字距 + uppercase 三重摧残（V-8）。

### 1.2 "没有动画"的真相：该动的没动，不该反复动的在反复动（motion.md）

全站有 21 处 transition/animation 声明（不是零），但：

- **M1 · Critical**：唯一的全局入场动画 `.fade-up`（44 处 JS 模板引用）挂在每个顶层 section 上，而 `renderCurrentContent()` 全仓 **139 处调用**做 `innerHTML` 全量替换——节点页搜索每 260ms 防抖、任务中心 15s 轮询、监控页 60s 刷新，任何一次都让**整页重新 560ms 淡入上移**，包括正在输入的搜索框本身。这是用户感知"动画很怪 / 等于没有动画"的第一元凶。
- **该有反馈的地方全是瞬间跳变**：全仓 `:active` 命中数 **0**（M2，按压无反馈）；侧栏导航无 hover（M3）；modal/抽屉 `display:none↔flex` 瞬变（M4）；成功/错误消息条瞬间出现瞬间消失（M5）；输入框聚焦无过渡而登录页有——同一产品两种手感（M9）。
- **无 motion token**：时长 140/160/560/720/950ms 硬编码散落（M14）；无 toast、无骨架屏（M15）。
- 做得最对的一点：`prefers-reduced-motion` 已有全局 kill switch（`base.css:63-71`），新增动画会自动被接管。

### 1.3 同源的结构缺陷：排障回路断在列表层（ia.md）

5 个 P0 直接影响"唯一运维用户"的日常：

1. **13 页缺页面标题层**，nodes 页反而双标题（2.1）——"我在哪个页"都要猜。
2. **节点页搜索框属性未转义**（2.2）：`nodes-page.js:190/204/214` 三处裸插值，输入 `"` 即塌掉整个工具栏——排障主战场页的最硬"难用"证据。
3. **深链不成体系**（2.3）：nodes/tasks/releases/tokens 的筛选与选中只活在内存，刷新即丢；全站 5 个页面的统计卡全部是无链接的 `<article>`——总览"待初始化 3"点不进"status=new 的节点"。
4. **节点清单没有 status 筛选**（2.4）：状态是这张表的第一排序键，却不可筛。
5. **hover-only 信息触屏/键盘永久不可达**（2.5，上轮 P0 未修）：公网 IP、配置、到期、带宽、分层取证全在 `opacity:0` 面板里，无任何可聚焦元素。

另有 46 处原生 `alert/confirm` 与内联 message 混用（2.8）、4 个壳层模态无 dialog 语义无焦点管理（2.9）——"廉价感"的直接来源。

### 1.4 影响小结

| 用户感知 | 机制根因 | 量化证据 |
|---|---|---|
| "太丑" | 无 token 约束 + 无度量学 + 默认主题选反 + 装饰错位 | 101/78/76 次硬编码、16 种圆角、32 字号、205 条浅色补丁 |
| "没有动画" | fade-up 随 139 处重渲染重放 + 交互态零反馈 | M1 Critical、`:active` 全仓 0、21 处声明集中 8 文件 |
| （未说出口）"难用" | 标题层缺失、搜索塌页、无 URL 深链、无 status 筛选、hover-only | ia 5×P0、46 处原生弹窗 |

---

## 2. 设计目标与原则（可验证）

每条都给出判据，验收时逐条核对（§5）。

| # | 目标 / 原则 | 可验证判据 |
|---|---|---|
| G1 | **组件层零硬编码色值**：`:root`/token 层之外，页面与组件 CSS 不出现字面量色值 | 机械扫描（预览页已内置同款 `scanPurity`）命中数 = 0 |
| G2 | **入场动画不随重渲染重放**：结构性入场只属于首帧（motion 规则 1） | 节点页搜索输入→停顿，整页不重淡入（§5 实测项 1） |
| G3 | **中文可读底线**：微文本 ≥11px；CJK 标签禁用 uppercase + 宽字距配方，改 `font-weight:600` + 正常字距 | 全库 `font-size < 11px` 命中 = 0；`letter-spacing` 收敛到 3 档（-0.02 / 0 / 0.06em） |
| G4 | **度量单一来源**：字号 ≤7 档、间距 4px 基线 ≤7 档、圆角 ≤4 档、动效时长 ≤3 档，全部 token 化（V-5/V-6/V-12/M14） | 去重后 `font-size` 值 ≤7、`border-radius` 值 ≤4；`--t-*`/`--ease` 存在且新改动引用 |
| G5 | **默认主题 = 第一公民**：不存在逐组件补丁层；换主题只改 token | 页面 CSS 文件中 `html[data-theme=…]` 选择器数趋近 0；首访默认与 `:root` 一致 |
| G6 | **状态四语义**：success/warning/danger/info 唯一出口；强调色永不表达状态，状态色永不兼任强调（V-10） | 状态相关色值只出现在 4 个语义 token + 其 dim 变体 |
| G7 | **每次操作有落点**：按压、导航 hover、聚焦、加载、成功、失败都有视觉响应（M2/M3/M5/M9/M15） | `:active` 命中 > 0；`.nav-item:hover` 存在；消息条有入场；toast 存在 |
| G8 | **深链契约**：列表页筛选/选中态可序列化进 URL 并可从 URL hydrate；统计卡可钻取（ia 2.3/2.4） | `nodes.html?status=new&q=…` 直接打开即呈现该筛选结果 |
| G9 | **hover 不承载唯一信息**（ia 2.5） | 触屏点击 / 键盘 Tab 均可达面板内容 |
| G10 | **架构红线不破**：无构建链、无框架、不 SPA 化；新动画只碰 `transform/opacity`；全部走现有 reduced-motion kill switch | `package.json` dependencies 仍只有 `qrcode`；`transition-behavior` 等仅作渐进增强不作基线 |

---

## 3. 三个候选方向对比

三款预览（`public/preview/`）已把共同底盘做实，选型只选**性格与代价**，不赌可行性：

- 共同点：token 作为真约束（每页自带"组件层硬编码色值 = 0"自动扫描）、M1 首帧门控演示（`data-rendered` + `:not([data-rendered])` 选择器，含"模拟重渲染不闪"按钮）、组件全套（按钮/表单/徽章/状态点/hover 面板/骨架屏/toast/带焦点陷阱的模态）、reduced-motion 全灭、真实节点台账语义。

| 维度 | **A · 控制室仪表**（Instrument Console） | **B · 安静账本**（Quiet Ledger） | **C · 工程原生**（Terminal-native Ops） |
|---|---|---|---|
| 性格 | 冷静、可信，像飞行仪表；注意力只被"可操作"（琥珀）与"异常"牵引 | 排版良好的运维台账；扫读零摩擦，读一天不累 | 粗粝、快、工具感；界面退到任务后面 |
| 适配场景 | 状态驱动的日常排障；节点/告警密度上升后仍成立 | 长时间读表、亮环境办公、对色敏感 | 单人高频操作、终端与图表重度使用 |
| 暗/亮默认 | **深色第一公民**（默认主题即 `:root`，无补丁层） | **浅色第一公民**（纸感白卡 + 墨字 + 发丝线；深色成切换层） | **深色（石墨）第一公民** |
| 字体策略 | IBM Plex Sans（拉丁）+ JetBrains Mono 自托管 woff2 子集；CJK 走 Noto Sans SC 子集或系统栈 | Source Sans 3 + Noto Sans SC + IBM Plex Mono 自托管子集 | **零 webfont**：诚实系统栈（system-ui/雅黑 + Cascadia Mono/Consolas），file:// 与生产渲染一致 |
| 动效层级 | 克制功能型（motion 种子 A）：按压、120–160ms 状态切换、运行态真实脉冲 | 流畅反馈型（motion 种子 B）：消息滑入、行展开高度过渡、200–280ms | 克制功能型 + 终端味：焦点环、caret 反馈、状态行内联刷新、机械 shimmer |
| 实现成本 | 中：token/组件重构 + 一次性字体子集资产（无构建链，产物直接放 `public/fonts/`） | 中高：浅色第一公民意味着现有深色面整体重写为底，深色反成覆盖层；动效层级在重渲染架构下最贵（退出动画按 motion 规则 4 需放弃） | **最低**：零字体资产、近直角、组件面最小；statline 替代卡片减少一层组件 |
| 主要风险 | CJK 子集体积（Noto Sans SC 全量数 MB，必须子集化或 CJK 退系统栈）；琥珀强调需守住"永不入状态"纪律 | 终端/xterm/ECharts 是深色岛，浅色主界面里嵌深色岛有割裂感；与现有 `:root` 深色资产方向相反，返工面最大 | 无品牌强调色、近直角可能被读成"没做完"；对"变好看"的期望兑现度最低 |

### 3.1 推荐（选型待用户拍板）

**推荐 A · 控制室仪表；C 作为低成本回退。** 理由按评审证据：

1. **深色第一公民是证据倾向**：V-2 的最小修正即"默认改 dark 与 `:root` 一致"；现有被认真设计的一面是深色；终端（xterm）、ECharts 地图、监控页天然是深色岛。A/C 顺水，B 逆水。
2. **mono 数字骨架是现有唯一被点名的好实践**（visual.md：tabular-nums 覆盖到位），A 把它升格为全数值/ID/时间的骨架，直接服务"纵向比对节点台账"这一核心任务。
3. **单一强调 + 状态四语义分离**是 V-10（琥珀既当品牌又当警告又当 relay）的最清晰解法；C 的"无强调色"更激进但主操作牵引力弱。
4. **动效层级**：motion.md §3 明确"克制功能型（推荐基线）"——A/C 的预览即此层级。
5. A 与 C 的差异其实只剩两个变量：**字体资产**（A 要，C 不要）与**强调色人格**（A 有琥珀，C 无）。若用户不想维护字体子集，选 C，或选 A 但字体策略走 C 的系统栈（见 D3，两问可解耦）。

不推荐 B 作为默认：不是它不好，而是它与现有深色资产、深色岛、重渲染架构三处都逆着，实现成本与返工风险最高；若用户明确偏好浅色办公，则 B 成立，但应知悉其代价。

---

## 4. 分期范围

### P0 · 系统性止血（不依赖方向选型，可立即开工）

| 项 | 内容 | 完成判据 |
|---|---|---|
| P0-1 字体落地 | 按 D3 二选一：a) 自托管 woff2 子集（拉丁 + mono；CJK 子集或退系统栈）+ `@font-face`；b) font-family 改纯系统栈并回调字距（去掉对 CJK 的负字距/宽字距） | 浏览器 DevTools 实测渲染字体 = 声明字体；V-8 判据（≥11px、无 CJK uppercase 宽字距）同步达成 |
| P0-2 默认主题修正 | `theme-bootstrap.js:3` `fallbackPreference` → `dark` | 无 localStorage 首访渲染深色；主题菜单默认项一致 |
| P0-3 token 强制（起步） | 补齐缺失语义 token；对最高频三族硬编码（`rgba(19,30,51,α)` 101 次 / `--line` 族 78 次 / `--cyan` 76 次）做机械替换；删除 `tokens.css:175-262` 复制块（`theme-bootstrap.js:34` 总会写 `data-theme`，该块冗余）；引入 `--fs-*`/`--sp-*`/`--r-*`/`--t-*` 标度 token | 预览页同款 `scanPurity` 扫描脚本纳入收尾检查，命中数较基线（255 次）下降 ≥90%；`border-radius` 去重值 ≤4 |
| P0-4 首帧门控（M1） | `renderCurrentContent()` 首次执行后给 `#page-content` 打 `data-rendered="1"`；CSS 改 `#page-content:not([data-rendered]) .fade-up {…}`（一行 CSS + 一行 JS，不动渲染逻辑） | §5 实测项 1、2 通过 |
| P0-5 搜索框转义（ia 2.2） | `nodes-page.js:190/204/214` 三处补 `escapeHtml(...)`（tasks 页同款写法） | §5 实测项 3 通过 |
| P0-6 页面标题层（ia 2.1） | shell 渲染后为全部页（除 login）注入统一标题条（`pageMeta.title` + `subtitle`，一个 h2 组件）；nodes 页页内标题降级为统计条，消除双标题 | 每页有且仅有一个页级 h2；15 个 `pageMeta.subtitle` 不再是死文案 |
| P0-7 动效基线补丁（motion 种子 A） | M2 按压 `:active`、M3 导航 hover、M9 输入聚焦过渡、M5 消息条入场（复用 fadeUp 缩短时长）——全部纯 CSS | `:active` 命中 > 0；`.nav-item:hover` 存在；§5 实测项 7 通过 |

**P0 整期判据**：G2、G3、G5、G7（基线部分）达成；`npm run check && node --test` 全绿；不新增任何依赖。

### P1 · 方向落地（依赖 D1/D2/D3/D4 拍板）

| 项 | 内容 | 完成判据 |
|---|---|---|
| P1-1 token 层重建 | 选定方向的 `:root` 块（预览页已写好）迁入 `public/styles/tokens.css`；另一主题只以 token 覆盖层存在 | G1 扫描 = 0；G4 标度全达标；G5 页面文件 `html[data-theme]` 补丁数趋近 0 |
| P1-2 组件层收敛 | 组件基线只在 `primitives.css` 定义一处；页面文件禁止覆盖组件 height/font/padding/color（V-7）；hover 面板最小兜底：`tabindex="0"` + `aria-label` + 点击 `.is-pinned`（ia 2.5 最小修正） | 同一组件（button/badge/stat-value/panel-title/chip）跨页计算样式一致；G9 最小判据达成 |
| P1-3 装饰剥离 | 删 `base.css:23-42` 网格/辉光、`page-hero::after`、`.dots` 假红绿灯；`--surface-*` 降为实色；渐变进度条改单色；`backdrop-filter` 只留 modal-backdrop | V-4 证据清单逐项 grep 为空；终端/图表色从同一 token 读取（V-11） |
| P1-4 URL 筛选契约（ia 2.3/2.4） | nodes/tasks 定义 query 参数（`?status=&q=&expiry=` / `?status=&task=`），渲染时 hydrate、变更时 `history.replaceState`（terminal 页已有同款）；筛选面板加 status select；5 页统计卡包 `<a>` 指向参数 URL | G8 判据：参数 URL 直接打开即呈现筛选结果；总览"待初始化 N"可点进节点清单 |
| P1-5 反馈通道统一（ia 2.8/2.9） | Toast（成功/信息）+ Confirm（12 处破坏性确认）替换 46 处原生 `alert/confirm`；4 个壳层模态补 `role="dialog"` + 焦点管理——实现路径按 D4（rebase 接线或重写） | `grep '\balert(\|\bconfirm(' public/js` 命中 = 0；§5 实测项 5 通过 |
| P1-6 台账密度（ia 2.6） | ledger 变体加"公网地址"列（复用 `renderPublicIpCell`）或 IP 进归属列 inline | 主工作页信息密度 ≥ 总览预览版 |

**P1 整期判据**：G1–G9 全部达成；选定方向的"设计契约"（预览页末节）逐条验收；§5 清单全过。

### P2 · 结构升级

| 项 | 内容 | 完成判据 |
|---|---|---|
| P2-1 工作台化 | 按 ia 种子 B（列表优先）为骨架 + 种子 A 总览重排：`buildOverviewAttentionItems` 提到第一屏第一块，KPI 卡全部变可点筛选链接，成本卡降第二屏 | 总览首屏 = 注意力队列；每个 KPI 数字可点进对应筛选列表 |
| P2-2 深链体系扩展 | releases/tokens/metrics/providers/routes 纳入 URL 契约；失败任务可贴链接直达；hover 面板内容彻底方案：落地为可点展开行或抽屉（ia 2.5 彻底修正） | 全站列表页刷新不丢筛选态；触屏/键盘可达全部第二层信息 |
| P2-3 断点统一（ia 2.13） | 定 1240/1024/768 三档，逐页 @media 就近归档；901–1024 档侧栏压图标栏 | 同一视口各页列数/折叠行为一致；1013 运营宽度无碎档 |
| P2-4 轮询属性补丁（motion 规则 3） | tasks 15s / terminal / metrics 60s 轮询路径：签名 diff 后只写 `el.style.width`/`textContent`，不重建节点（照抄 topbar chips 已有模式）；`.stat-rail` 加 `transition: width` | 统计条随数据"长"而不是"跳"；§5 实测项 2 在监控页同样成立 |
| P2-5 发布中心回路（ia 2.10） | 发布记录面板提到表单前；存在 `running` 记录时轮询；徽章词按状态族拆开 | 发布后无需手动刷新即见终态 |
| P2-6 （可选增强）MPA View Transitions | 各 HTML 加 `<meta name="view-transition" content="same-origin">`；仅 Chrome/Edge/Safari 17.4+ 生效，其余无感回退 | 非必改；上线前须确认不与 P0-4 门控互相打架 |

---

## 5. 验收标准（可执行检查清单）

### 5.1 机械扫描（脚本可证）

- [ ] `:root`/token 层之外，`public/styles/**` 字面量色值（hex/rgb()/rgba()）命中 = **0**（G1；预览页 `scanPurity` 同款逻辑）
- [ ] `public/styles/pages/**` 中 `html[data-theme=` 选择器命中 ≤ 5（G5，基线 205）
- [ ] `font-size` 去重值 ≤ 7 档，且无 `< 11px`、无半像素、无 px/rem 混用（G3/G4）
- [ ] `border-radius` 去重值 ≤ 4（基线 16）
- [ ] `letter-spacing` 去重值 ≤ 3 档（基线 16）
- [ ] `:active` 命中 > 0（基线 0）；`.nav-item:hover` 存在
- [ ] `grep '\balert(\|\bconfirm(' public/js/` 命中 = 0（基线 46）
- [ ] `role="dialog"` 覆盖全部壳层模态（基线 0）
- [ ] `package.json` dependencies 仍只有 `qrcode`（G10）
- [ ] `npm run check && node --test` 全绿；`test/route-table.test.js` 矩阵不变（UI 改版不动 API）

### 5.2 手动实测（浏览器，对应 motion.md §4 建议）

1. [ ] **节点页搜索框输入→停顿 260ms：整页不再重淡入**（M1 修复的直接验证；改版前必现，是用户"动画很怪"的第一元凶）
2. [ ] 任务中心挂一台 `running` 任务等 15s 轮询：列表不"跳一下"，选中行不丢焦点
3. [ ] 节点页搜索框输入 `"` 与 `<script>`：工具栏完好，刷新后 URL 携带该查询
4. [ ] 清 localStorage 首访：落在深色主题；主题切换往返无穿帮
5. [ ] 键盘全流程：Tab 进模态 → 填表 → 提交 → Esc 关闭 → 焦点归还触发器（C 契约判据）
6. [ ] 触屏（或 DevTools 模拟）：点节点行 IP/资产格，第二层信息可达且可固定
7. [ ] 系统开启"减弱动态效果"：全部新动画熄灭，界面仍完整可用
8. [ ] 1024 与 1440 宽度：台账无横向溢出、纵向对齐不破坏（B/C 契约判据）
9. [ ] 打开任一 `public/preview/direction-*.html` 点"模拟重渲染（不闪）"，再在产品页做同样操作——行为一致
10. [ ] 三处统计卡（总览/令牌/监控）点击后进入带筛选参数的列表页，结果与卡片数字一致

---

## 6. 风险与不做项

### 6.1 明确不做（Non-goals）

- **不做 SPA 化 / 不引入框架**：保留 16 个独立 HTML + 原生 ES module + `innerHTML` 全量重渲染架构；动效策略适配它（motion §2 四规则），而不是推翻它。lit-html 是否随组件层进入生产，见 D4——即便 rebase，也只作为组件模板工具，不改变 MPA 架构。
- **不引入构建链**：无打包、无转译、无 CSS 预处理。字体子集化是一次性离线操作，产物（woff2）直接放 `public/fonts/`。
- **不做多租户门户 / 终端用户自助**（current-state-prd §12 边界不变）。
- **不做虚拟列表 / diff 渲染 / 局部重渲染引擎**：当前 6–8 台节点规模不需要；P2-4 的属性补丁只覆盖轮询路径。
- **View Transitions 不作基线**（motion M16：机会而非必改，放 P2-6 可选）。

### 6.2 风险与缓解

| # | 风险 | 缓解 |
|---|---|---|
| R1 | **低配 VPS 性能与字体体积**：Noto Sans SC 全量数 MB，自托管会拖慢首屏 | 拉丁 + mono 子集（各 ~30–80KB woff2）自托管，**CJK 走系统栈**（雅黑/PingFang）；`font-display: swap`；C 方向天然无此风险 |
| R2 | **16 页回归面**：token 机械替换触及 18 个 CSS 文件，改一处漂全站 | P0/P1/P2 分期；5.1 扫描门禁逐期收紧；codex 分支的 `test/visual/`（Playwright 截图 + axe）可作为 rebase 候选资产（dev-only，不违 G10） |
| R3 | **共享文件冲突**：`public/styles/tokens.css`、`runtime-store.js` 等是并行手册定义的跨窗口共享文件 | UI 改版作为单窗口串行；改版期间其他模块窗口冻结 `public/styles/**`（手册 §4 已是只读约定） |
| R4 | **codex 分支组件层取舍**（见 §6.3） | 先拍 D4 再排 P1-5 工期 |
| R5 | **动效与重渲染架构互踩**：连续性动画误走全量重建路径则静默失效 | 严格执行 motion §2 四规则；P2-4 前不给 `.stat-rail` 承诺过渡 |
| R6 | **审美选型落差**：预览是静态样片，产品化有边角 | P0 先兑现"不闪 + 字体 + 主题"三件可感知的止血，方向落地增量交付 |

### 6.3 未合并分支 `codex/local-pre-sync-20261026` 的处理（rebase 接线 vs 重写）

实测分叉：merge-base `46544c0`（主题持久化）；分支领先 main **15 个提交**（57 文件、约 7.9k 行新增），落后 main **85 个提交**——即 ia.md 所说"落后窗口 B 假结论收口与状态分层修复"，之后 main 又走了 metrics 页、Clash 订阅等多轮。

分支资产盘点：

- **可复用**：`public/js/components/{modal,modal-runtime,confirm,toast,empty,filter-bar,status-dot,workflow-steps}.js`（markup 工厂 + runtime 分层，附 9 个 `test/components/*.test.js`）；`test/visual/` 截图与 a11y harness。
- **不可照搬**：`public/styles/tokens-v2/`（"Vercel x Dark"是第四套 token 体系，与本次选定方向冲突，应废弃）；`public/_preview.html` 与 `sketches/`（历史样片）；分支上的 `package.json`（`check` 脚本是旧版单文件检查，`test` glob 与 main 不同，rebase 时必须以 main 为底重放）。
- **需拍板的依赖**：8 个组件全部 import 自 `public/vendor/lit-html.js`（jsDelivr 打包的 lit-html 3.3.3 单文件，无构建链可直用）；devDependencies 新增 playwright/@axe-core/pixelmatch（仅测试期，不进生产运行时）。

| 路线 | 成本 | 风险 | 适用 |
|---|---|---|---|
| **rebase 接线**（推荐默认） | 组件层 15 提交以 main 为底重放（约半天–1 天），再逐页替换 46 处 alert/confirm 与 4 个模态 | 落后 85 提交，接线点（`provisioning-modals.js` 等）已多轮改动，冲突需人工过；引入 lit-html 需用户认可 | 用户接受 lit-html 作为组件模板工具 |
| **重写** | 按选定方向预览的组件语义，用纯模板字符串重写 Modal/Toast/Confirm/Empty（约 1–2 天），复用其测试用例思路 | 丢掉分支已验证的焦点陷阱/Esc/滚动锁实现细节，需重新测 | 用户拒绝新增 vendor 依赖 |
| **推迟** | P1-5 降级为"最小修正"：现有 4 模态补 `role="dialog"` + 焦点三件套（ia 2.9 原文方案），toast 后补 | 46 处原生弹窗多活一轮 | 工期紧张时的兜底 |

---

## 7. 决策请求（待用户拍板）

| # | 问题 | 选项 | 产品建议 |
|---|---|---|---|
| **D1** | 方向选型 | A 控制室仪表 / B 安静账本 / C 工程原生 | **A**；不想维护字体资产则 C；明确偏好浅色办公则 B（知悉 §3 代价） |
| **D2** | 暗/亮默认 | 深色第一公民（A/C）/ 浅色第一公民（B）；另一主题一律只做 token 覆盖层 | **深色**（与 `:root` 现状、终端/图表岛一致） |
| **D3** | 字体策略 | a) 拉丁 + mono woff2 自托管子集、CJK 走系统栈 / b) 全自托管含 Noto Sans SC 子集 / c) 纯系统栈（C 路线） | **a**：兑现 Plex/Mono 设计意图，又不在低配 VPS 上背 CJK 字体体积 |
| **D4** | 组件库 | rebase codex 分支接线（含 vendored lit-html + Playwright 测试 harness）/ 纯模板字符串重写 / 推迟到最小修正 | **rebase 接线**；若拒绝任何 vendor 依赖则重写——两案都保留其测试用例思路 |
| **D5** | 动效层级 | 克制功能型基线（motion 种子 A）/ P1 即叠加流畅反馈层（种子 B：抽屉开合、行展开过渡、消息滑入）/ 氛围光效（种子 C） | 基线进 P0-7，**反馈层进 P1**（M4 模态动画挂 shell 稳定 DOM，安全且收益大）；氛围光效观察一周后再议 |

**决策影响**：D1+D2 决定 P1-1/P1-2 的 token 层内容；D3 决定 P0-1 路线与 R1 风险等级；D4 决定 P1-5 工期与 R4；D5 决定 P1 是否包含 M4/M7/M8 动画包。P0 全部七项不依赖任何决策，可先行。

---

## 附：预览页索引

| 方向 | 文件 | 内含 |
|---|---|---|
| 对比入口 | `public/preview/index.html` | 三方向最小样片横向对比 + 硬约束说明 |
| A | `public/preview/direction-a-instrument.html` | 深色 token 面板（7 档字号/4px 基线/4 档圆角/motion token）、组件全套、节点台账、8 组动画演示（含 M1 门控"模拟重渲染不闪"）、设计契约 |
| B | `public/preview/direction-b-ledger.html` | 浅色纸/墨/发丝线 token、6 档字号、流畅反馈演示、设计契约 |
| C | `public/preview/direction-c-native.html` | 零 webfont 诚实系统栈、无品牌强调色、statline/外露列线、终端味动效演示、设计契约 |
