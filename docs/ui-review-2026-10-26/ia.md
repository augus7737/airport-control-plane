# 信息架构 / 可用性评审（机场控制台）

- 评审人：critic-ia（只读评审，未改任何产品代码）
- 状态：最终版（2026-10-26）；基线 `b68ece5`（main）
- 方法：以 `public/app.js` pageMeta + `public/js/layout/shell-template.js` 导航为骨架，逐页读渲染函数与对应 CSS；对照 `docs/ui-layout-audit-2026-09-23.md`（F1~F4 / 窗口 A·B·C）与 `docs/module-ui-optimization-plan.md`（第十一轮已修项）核对"已修 / 残留 / 修得不一致"
- 范围：结构与状态层面（导航层级、首屏任务、表格密度、状态完整性、表单与模态、响应式）。视觉层（配色/字阶/质感）不在本报告内

## 0. 与 2026-09-23 审计的对账（先说结论）

| 上轮项 | 当前状态 | 证据 |
|---|---|---|
| F1 表格 min-width 顶穿 grid 轨道（内容永久不可达） | **已修**：各页 workspace 主轨道已是 `minmax(0,…fr)` | `layout.css:416`、`tokens.css:15`、`access-users.css:5`、`releases.css:2`、`overview.css:159` |
| F1 后半：`.table-shell` 内部横滚零线索 | **未修** | `primitives.css:362`（`.list-table{min-width:1080px}` 全站地板）、`releases.css:183`、`access-users.css:242`、`tokens.css:29` |
| F2 破坏性动作零确认 | **未修**（窗口 C 排队） | `releases-page.js:1112-1154`（立即发布无确认）、`node-detail-actions.js:353-367`（执行初始化） |
| F3 假结论族（读不到冒充"没有"） | **已修但只覆盖 3 页** | `getCollectionHealth` 仅 `tasks-page.js:434-435`、`metrics-page.js:332/403`、`terminal-page-actions.js:86` 消费 |
| F4 字号标度 | 窗口 A 排队（视觉专家范围，不重复计） | — |
| 12 页缺页面标题层 | **未修**，现为 13 页 | `provisioning-modals.js:93-95`（hero 仅 nodes） |
| 状态列 ellipsis 裁掉分层告警 | **已修**（2026-10-10 `12c4ce7`） | `node-table-cells.js:73`（`.status-layer-alert` 单独成行）、`primitives.css:310-317` |
| 探测摘要 subline 仍被裁（上轮自记遗留） | **未修** | `primitives.css:299-306`（nowrap+ellipsis）、`project-progress.md:366` |
| 节点清单搜索框属性未转义（P0 bug） | **未修** | `nodes-page.js:190/204/214` |
| hover-only 信息（IP/资产）触屏键盘不可达 | **未修** | `primitives.css:615-640`、`hover-panels.js:108-111` |
| 令牌有效期入口缺失 / 明文常驻 | **未修** | `tokens-page.js:68-72`（过期/用尽只有"调整上限"）、`tokens-page.js:142`（明文整串） |
| 厂商页无到期/续费字段 | **未修** | `providers-page.js` 全文 grep `expires_at|到期|续费` = 0 命中 |
| 登录 429 覆盖后端重试秒数 | **未修** | `login-page.js:93-94` |
| 断点统一 | **未修** | 见 §2.13 |

与未合并分支 `codex/local-pre-sync-20261026`（2026-08-31）的关系：该分支已写好 Modal（焦点陷阱+Esc+滚动锁）、Confirm、Toast、Empty/Loading/Error、WorkflowSteps、FilterBar、StatusDot 组件（`public/js/components/*`），但落后于 main 的窗口 B 修复与状态分层修复，且零页面接线。本报告多处"最小修正"以**复用该组件层**为默认方案——建议先把它 rebase 到 main 再接线，不要在窗口 A 里再造第三套组件。

---

## 1. 结构方向种子（三选一或组合，先定方向再修清单）

### 种子 A｜驾驶舱式总览（状态驱动）
把总览从"8 张静态 KPI + 预览表"改成"注意力队列即首屏"：`overview-page.js:297-356` 的 `buildOverviewAttentionItems` 已经是全站最好的结构（优先级排序 + 每项带"终端/查看详情"动作），把它提到第一屏第一块；KPI 卡全部变成可点筛选链接（依赖 §2.3 的 URL 筛选）；成本 4 卡降级到第二屏。
**适配心智**：运维者每天打开控制台是为了回答"现在哪里坏了、哪台要续费"，不是浏览台账。适合节点数继续增长、故障驱动操作的阶段。

### 种子 B｜列表优先工作台（台账驱动）
保持现有页面集合，把"列表 + 筛选 + 深链"做成统一契约：每个列表页（nodes/tasks/releases/tokens/access-users）的筛选与选中态序列化进 `location.search`（access-users/system-templates/terminal 已有先例，见 §2.3），统计卡=保存的筛选快捷方式，hover 面板改为可点开展开行或抽屉。
**适配心智**：单人运维、节点量小（当前 6-8 台），一切皆表格，"把这条失败任务贴进故障群"是真实高频动作。改动成本最低，与现有代码形态最贴合。

### 种子 C｜任务流向导（流程驱动）
以"纳管 → 初始化 → 发布 → 验证订阅"四步为主干（codex 分支的 `workflow-steps.js` 组件现成），总览变成每条链路的卡点看板，各配置页（令牌/接入用户/协议模板/节点组）标注"服务于流程哪一步"。
**适配心智**：批量上新机器、低频但成套的操作日。与日常排障回路有冲突（排障不看流程看状态），建议作为**首跑/引导模式**叠加在种子 A/B 之上，而非默认骨架。

**推荐**：B 为骨架（收掉最多 P0/P1），叠加 A 的总览重排；C 留作引导层。

---

## 2. 问题清单（按影响排序）

### 2.1 【P0】页面标题层全站缺失，且 nodes 页标题重复两次
- 证据：`provisioning-modals.js:93-95` `shouldShowBootstrapHero` 只对 `nodes` 返回 true → hero（`shell-template.js:155-176`）只在节点清单渲染；其余 13 页从侧栏 h1（`shell-template.js:95`）直接跳到面板 h3，`app.js:179-300` 里 15 个 `pageMeta.subtitle` 除 nodes 外全是死文案。同时 nodes 页出现两个"节点清单"标题：hero 的 `h2`（`shell-template.js:159`）+ 页内 `nodes-overview-header` 的 `h2`（`nodes-page.js:63-65`）。
- 影响：用户无法一眼确认"我在哪个页、这页干什么"；层级断层是"廉价感"的结构来源之一。
- 最小修正：在 `page-render-runtime.js:117` 渲染 shell 后，为所有页（除 login）注入统一标题条（`pageMeta.title` + `subtitle`，一个 h2 组件）；nodes 页把 `nodes-page.js:58-84` 的页内标题降级为统计条（去掉 eyebrow+h2+p，保留 pills），避免双标题。

### 2.2 【P0】节点清单搜索框属性未转义，输入 `"` 即塌掉工具栏
- 证据：`nodes-page.js:190` `value="${appState.filters.query}"`、`:204` `value="${provider}"`、`:214` `value="${region}"` 均无 escapeHtml。同仓同类控件已修：`tasks-page.js:745` 用 `escapeHtml(appState.taskCenter.query)`。
- 影响：排障主战场页，搜索含引号/尖括号的 IP 片段直接破坏 DOM——这是"难用"的最硬证据。
- 最小修正：三处补 `escapeHtml(...)`（与 tasks 页同款写法）。

### 2.3 【P0】深链不成体系：列表页筛选态不进 URL，统计卡不可钻取
- 证据：读 `location.search` 的只有 `node-navigation.js:5`（?id）、`terminal-page.js:72`（?operation_id）、`access-users-page.js:230`（?user_id&share=1）、`system-templates-page.js:105`（?node_id&template_id）；nodes/tasks/releases/tokens/metrics/providers/routes 的筛选与选中只活在内存（`runtime-store.js`），刷新即丢。全站 5 个页面的统计卡（`overview-page.js:230-287`、`tokens-page.js:88-93`、`metrics-page.js:436-447`、`releases-page.js:603-608`、`nodes-page.js:67-79`）全部是无链接的 `<article>`。
- 影响："看状态→排障"回路断在列表层：总览"待初始化 3"点不进"status=new 的节点"；失败任务无法贴链接给同事；发布中心"查看回显"（`releases-page.js:503`）证明这套深链模式已经存在且好用，只是没推广。
- 最小修正：给 nodes/tasks 定义 query 参数（`?status=&expiry=&q=` / `?status=&task=`），渲染时 hydrate、变更时 `history.replaceState`（terminal 页已有同款：`terminal-page-actions.js:58`）；统计卡包 `<a>` 指向对应参数 URL。

### 2.4 【P0】节点清单没有"状态"筛选维度
- 证据：`nodes-page.js:86-152` `applyNodeFilters` 支持 query/source/provider/region/renewal/expiry/accessMode，唯独没有 status（active/new/degraded/failed）；筛选 UI（`:187-247`）也没有该控件。
- 影响：状态是这张表的第一排序键（状态列在第二列、总览按状态计数），却不可筛——"待初始化 N 台"无处可去，排障时无法只看红黄节点。
- 最小修正：filter 面板加一个 status select（全部/可用/待初始化/降级/异常），`applyNodeFilters` 加一条等值判断；与 2.3 的 URL 参数一并做。

### 2.5 【P0】hover-only 信息在触屏与键盘永久不可达（上轮 P0 未修）
- 证据：`primitives.css:615-640` 面板默认 `opacity:0; pointer-events:none`，仅 `:hover`/`:focus-within` 显示；`hover-panels.js:108-111` 只绑 `mouseenter/focusin`。归属/资产/状态三格的 compact 内容（`node-table-cells.js:166-214, 250-290`）没有任何可聚焦元素，focus-within 实际触发不了。公网 IP、配置规格、到期日、带宽、流量、月成本、分层取证全在面板里。
- 影响：手机/平板上打开节点清单只能看到主机名+状态点；键盘用户永远读不到排障必需的第二层事实。
- 最小修正：给 `.cell-hover-card` 加 `tabindex="0"` + `aria-label`（focusin 已绑，一行 CSS/JS 即通）；触屏兜底用点击切换 `.is-pinned` 类（hover-panels.js 加一个 click 分支）。彻底方案是窗口 C 的"面板内容落地为展开行"。

### 2.6 【P1】台账版节点表比总览预览版信息更少
- 证据：`node-table-cells.js:330-341` preview 变体有"公网地址/配置"两个真列；`:342-349` ledger 变体只有 节点/状态/归属与接入/资产/操作 5 列，IP 与配置被收进 hover。
- 影响：主工作页密度反而低于首页预览，排障时"看 IP"这个最高频动作被藏起来。
- 最小修正：ledger 增加"公网地址"列（复用 `renderPublicIpCell`），或把 IP 直接渲染进归属列 inline 行（`node-table-cells.js:170` 的 subline 位置）。

### 2.7 【P1】"读不到≠没有"只收口了 3 页，其余页空态仍在说谎
- 证据：B1 修复后 `getCollectionHealth` 仅被 tasks/metrics/terminal 消费（见 §0 表）；`nodes-page.js:266-270`、`tokens-page.js:82`、`access-users-page.js:985`、`providers-page.js:446`、`proxy-profiles-page.js:645`、`releases-page.js:531-534` 的"还没有 X"文案在 fetch 失败时照样出现（`runtime-api.js` 失败返回空集合，页面不查 health）。
- 影响：网络抖动/后端 500 时全站仍可能集体显示"0 台/0 条"，运营查错方向——这正是上轮窗口 B 要根除的缺陷族，收口不完整。
- 最小修正：各列表页空态渲染前查一次 `getCollectionHealth(source)`，失败分支复用 tasks 页已定型的文案模式（`tasks-page.js:471-472`）。

### 2.8 【P1】反馈通道混用：46 处原生 alert/confirm 与内联 message 并存
- 证据：`grep '\balert\(|\bconfirm\(' public/js` = 46 处（11 个文件）。同一页内两种通道：releases 表单校验用 `windowRef.alert`（`releases-page.js:1131-1147`），提交结果却用内联 `.message`（`:722-739`）；成功通知也用阻塞弹窗（`node-detail-actions.js:102` "节点已删除…"、`platform-ssh-page.js:333/367`）。破坏性确认 12 处 `windowRef.confirm`（删除节点/接入用户/系统用户/系统模板/协议模板/节点组、厂商删除、令牌停用、回滚二次确认 `releases-page.js:310`、结束 Shell 会话、任务动作 `tasks-page-actions.js:409`）。
- 影响：原生弹窗样式与产品脱节（廉价感直接来源），阻塞主线程，无法带操作按钮（"去令牌页"这类后续动作做不了）。
- 最小修正：接线 codex 分支的 Toast（成功/信息）+ Confirm（破坏性确认）组件替换 46 处调用；校验错误就近改为字段旁内联 message（token 模态已有 `#token-message` 先例，`provisioning-modals.js:212`）。

### 2.9 【P1】4 个壳层模态无 dialog 语义、无焦点管理
- 证据：`provisioning-modals.js:103/179`、`node-asset-modal-templates.js:11` 均为 `div.modal-backdrop`；全站 `grep role="dialog"|aria-modal` = 0 命中；打开不移入焦点、关闭不归还触发器；`bindEscapeClose`（`provisioning-modals.js:225-236`）绑在 document 且不检查 open 状态（资产模态已加 open 检查——同类行为两处实现不一致）。
- 影响：键盘/读屏用户进不去也出不来；Tab 会跑到弹窗背后的页面上。
- 最小修正：换用 codex 分支 `modal.js`（已实现焦点陷阱+Esc+滚动锁），或最小化：给现有 4 个模态补 `role="dialog" aria-modal="true"`、open 时 focus 首个控件、close 时归还触发器、Escape 处理检查 open。

### 2.10 【P1】发布中心首屏顺序与"发布后无轮询"
- 证据：`releases-page.js:602-764` 左栈顺序 = 发布表单（612-741，含两组 `<details>` 选择器）→ 发布记录列表（743-764）；排障回路"看最近发布状态"要滚过整个表单。提交后 `releases-page.js` 无任何 `setInterval`，新记录停在"执行中"不动（上轮 §2 已记，未修）；`statusText` 把 success 译成"可用"、failed 译成"异常"（`core-formatters.js:3/10`），终态与 running/partial 共用 `badge-running` 蓝（`:21-23`）。
- 影响：这页同时承担"发布"和"验证发布"两个任务，但布局只服务前者；发布完还得手动刷新才知道成没成。
- 最小修正：把"发布记录"面板提到表单之前（或做成 tabs：记录/发起）；列表存在 `running` 记录时复用 tasks 页的轮询模式（`tasks-page-actions.js:269` `shouldPollTasks` 同构）；徽章词按状态族拆开（success→"已生效"，failed→"失败"）。

### 2.11 【P1】任务中心 sticky 筛选在 721-1100 档吃掉首屏
- 证据：`tasks.css:72-90` 筛选工具栏 `position:sticky; top:16px`，`tasks.css:469-478`（≤1100）换行成 4 行 ≈256px；首行任务被推到 y≈570（上轮实测，未修）。
- 影响：抵消第八轮"失败队列优先"的首屏收益。
- 最小修正：≤1100 档取消 sticky（`position:static`），或把状态/类型两个 select 收进一个"筛选"details 折叠。

### 2.12 【P1】令牌页两个已取证缺口仍在
- 证据：`tokens-page.js:68-72`：`expired/exhausted` 令牌只剩"调整上限"，无改 `expires_at` 入口（改完仍不可用，运营误以为恢复）；`:142` 新建令牌明文整串常驻右栏（表格行走掩码 `:74`）。
- 影响：P0 产品缺口 + P1 安全（上轮已定级，窗口 C 排队）。
- 最小修正：行内动作对 expired/exhausted 增加"续期"（PATCH expires_at，后端窄口已有 PATCH 语义）；明文块加"收起"开关并默认 60s 后掩码。

### 2.13 【P1】断点体系仍不成一套，901-1180 是最差档
- 证据：壳层 900/980/720（`primitives.css:1185/1249/1278`）；页内 1220（`node-detail.css:725`）、1180（`nodes.css:475`、`tokens.css:68`、`releases.css:257`、`providers.css:259`、`proxy-profiles.css:195`）、1120（`routes.css:510`、`terminal.css:502`）、1100/1101（`tasks.css:222/473`、`access-users.css:814`）、960/640（`login.css:256/267`）、480（`nodes.css:524`、`access-users.css:891`）。侧栏 212px 常驻到 ≤900 才折叠（`layout.css:3`）。
- 影响：同一视口宽度下各页列数/折叠行为互不相同；1013 运营宽度正踩在最碎的区域。
- 最小修正：定一套全站断点（建议 1240/1024/768 三档），逐页把现有 @media 值就近归档；901-1024 档侧栏压到图标栏或 160px（上轮建议）。

### 2.14 【P2】状态 subline 探测摘要仍被裁（上轮自记遗留）
- 证据：`primitives.css:299-306` `.status-subline{white-space:nowrap; ellipsis}`；`project-progress.md:366` 明确记"遗留：副行探测摘要在 1440 仍被裁，归窗口 A"。
- 最小修正：subline 允许两行（`-webkit-line-clamp:2`）或把"管理耗时"挪进 hover 面板，inline 只留相对时间。

### 2.15 【P2】中转拓扑：地图占首屏、分组链路被推后
- 证据：`routes-page.js:988-1011` 顺序 = 统计 → 地图面板（994）→ 分组卡（1011）；上轮实测 @390 分组卡在 y≈3000。
- 最小修正：≤720 档把分组卡排到地图之前（CSS order 即可），地图 `roam` 在触屏禁用（窗口 C 项）。

### 2.16 【P2】节点详情操作 aside 在窄屏沉底
- 证据：`node-detail-page.js:110-113` DOM 顺序 main→aside；`node-detail.css:735-737` ≤980 单列后 aside 到文档末尾（上轮实测 @390 在 7228px 处）。
- 最小修正：≤980 时 aside `order:-1` 置顶（操作台先于事实卡，符合排障顺序）。

### 2.17 【P2】空态文案口径不一致（无数据 vs 无匹配）
- 证据：已区分：nodes（`nodes-page.js:266-270`）、tasks（`tasks-page.js:468-474`）、releases（`releases-page.js:531-534`）、system-users（`system-users-page.js:295`）。未区分：access-users（`:985` "还没有符合条件的接入用户"一句混两态）、proxy-profiles（`:645`）、providers（`:446`，该页有搜索框但空态不提筛选）。
- 最小修正：三处套用 nodes 页现成的两分支模板文案。

### 2.18 【P2】登录页 429 文案覆盖后端已送达的重试秒数
- 证据：`login-page.js:93-94` 硬编码"请稍后再试"；`error.message` 里已带 `retry_after_seconds`（上轮 §4 已取证，修法=删该分支）。
- 最小修正：429 分支直接用 `error.message`。

### 2.19 【P2】厂商页仍不回答它唯一要答的问题
- 证据：`providers-page.js` 无到期/续费字段（grep 0 命中），而 13 控件的常驻表单 aside（`:587-719`）占满右栏；上轮定级 P0（信息架构），窗口 C 排队。
- 最小修正：台账表加"最近到期"列（数据已在 `/costs/nodes`），表单收进 `<details>` 或模态。

---

## 3. 未跑到的检查（如实声明）

- 本次为纯代码评审，未起实例做六宽度实测；宽度类结论（2.11/2.13/2.15/2.16）引用的是 2026-09-23 审计的实测数据 + 当前 CSS 逐行核对，两处数据源一致。
- 触屏行为（2.5）按 CSS/JS 绑定推断，未在真机验证。
- `codex/local-pre-sync-20261026` 组件质量未运行验证，仅核对存在性（`git diff --stat`）。
