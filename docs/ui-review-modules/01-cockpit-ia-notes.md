# 驾驶舱蓝图 IA/口径会审笔记（角色：critic-ia）

- 对象：`docs/ui-review-modules/01-overview-cockpit-blueprint.md`（lead 蓝图）+ `01-overview-ops-data.md`（product 底料）
- 基线：HEAD `4060701`（含总览修复批 `7a15122`：异常口径/术语表/双时间戳前已部分落地，本笔记按修复后的现实代码判定）
- 判定分级：✅照准 / ⚠️有条件照准（附措辞/条件）/ ❌需改（附替代）
- 只诊断，未改 src。

## ① strip 口径与重复表达、心跳统一

### BI1 ⚠️ 舰队分段条 + 「节点6 可用1 降级5 失败0」——双编码保留，但必须同函数同源且排序确定
- 判定：重复表达在驾驶舱是**特性不是缺陷**（分段条给分布形态、数字给读数），照准保留。
- 条件1：分段条与四计数必须由同一个 `computeFleetCounts(nodes)` 派生（一次调用出全部 strip 数字），禁止各自 filter——否则 60s 补丁窗口内条与数会差一拍。
- 条件2：分段条每格=一台节点，**格序必须是确定排序**（建议 degraded→failed→active→new 再按名称；不能用 `registered_at` 倒序——nodes GET 本身按 registered_at 倒序，新增节点会让旧格集体位移，违反验收「列表无闪跳」）。
- 条件3：>12 台时分段条退化（一格变细线），蓝图加一句「本期按 ≤12 台设计，超量后退化为 4 色比例条」即可，不阻塞 phase 1。

### BI2 ✅ 顶栏芯片在总览页全部撤除（回答 lead 的问题：撤）
- 实测代码事实：顶栏左区现值 = `环境 本地控制面`（静态摆设，`shell-template.js:147`）、`控制面 <span id=service-state>`（已由 F6 接 healthz 真探活，`page-render-runtime.js:59-72`）、`更新于 <span id=data-updated-at>`（整页装载时盖章，:167）、+ overview/nodes/tokens 三页追加 `注册令牌/纳管地址`（:152-159）、所有页追加 `SSH 密钥`（:161-163）。
- 判定：strip 上线后，这 6 个 chip 在总览页**全部与 strip 或 C 重复**（控制面在线→strip 心跳；更新于→strip 时间戳；注册令牌/纳管地址/SSH→C 行 kv；环境→无信息）。驾驶舱页 topbar-left 清空，只留 actions 的「刷新」按钮；nodes/tokens 页维持现 chips（它们没有 strip，phase 2 舰队迷你条再统一）。
- 措辞/实现口径：`#service-state` 与 `#data-updated-at` 是 id 不是 class——总览页撤 chip 后，把这两个 id 移到 strip 槽位（id 唯一性不破），`syncServiceState()`/盖章逻辑零改动即复用；「控制面」全站一个词（勿在 strip 写「平台」）。

### BI3 ✅ 侧栏徽标与 strip 不冲突，phase 2 侧栏状态点复用同一函数
- 侧栏「节点清单 6」由 `nav-node-count` 用 `appState.nodes.length`（`page-render-runtime.js:75-76`），与 strip「节点6」同 store 同数——一致性成立，照准。phase 2 侧栏状态点必须调 `computeFleetCounts`（BI1 条件1），不得再各写 filter。

## ② A 火情队列与 strip 计数、红多久了

### BI4 ⚠️ strip 状态计数 ≠ A 队列条数——两处都保留，但 A 标题必须用「火情 N」并自解释
- 代码事实：A 沿用 `buildOverviewAttentionItems`（`overview-page.js:297-356`），入队条件 = 状态异常（degraded 90/failed）∪ 到期窗口（82）∪ 健康分<60（80）。strip 的「降级5 失败0」只数 `node.status`（管理链路单值语义，`probes/executor.js:1030`）。因此演示数据下 strip 状态异常 5，A 可能 6 行（含健康分低/到期但 status=active 的机器），且**业务层红但 status=active 的节点 strip 计为「可用」**——30 秒扫一眼会在两处对不上账。
- 判定：不改 attention 排序函数（照准），但：A 面板标题写「火情队列 · 6」，N=`attention.length`；标题下 tiny 措辞「含到期与健康预警；台账状态列可能仍显示可用」。每行必须带问题 pill（降级/3 天后到期/健康 54），无红状态却入队的行由 pill 自解释。
- 禁止：strip 再放一个「异常 6」计数（修复批 stat 带已有一张「异常节点」卡，蓝图删卡进 strip 时**只保留 strip 一处**，且 strip 里状态四数与火情 N 是两个口径，措辞上「降级5 失败0」不加「异常」帽子，火情帽只给 A）。

### BI5 ❌ 「红多久了(layer_status.observed_at)」是口径错误——observed_at 是「上次取证」不是「红起点」
- 代码事实：`layer-status.js:70-87`——每层读数自带 `observed_at`，未取证的层**沿用上轮读数**（carry-over），每轮探测把被复探层的 observed_at 向前推。一个红了 3 小时的节点，只要每小时复探到红，observed_at 永远是「1 小时内」。巡检默认 1h 一轮（`server.js:160-168`），所以 observed_at 相对时间恒 ≤ 巡检间隔，**系统性低估红时长且无「起点」语义**。
- 替代（phase 1 二选一，均纯前端）：
  - a.（推荐，诚实且零额外数据）列名「上次确认」，值=`layer.observed_at` 相对时间；验收脚本里「着火多久」改问「红最后一次确认是什么时候」；
  - b.（可做，措辞「红 ≥ x」）从 `appState.probes`（hydrate 已有，500 条上限）按节点+层回溯：最近一次 ready 之后的最早连续 unreachable 的 observed_at = 红时长下界，写「红 ≥ 3h」。措辞必须带「≥」（carry-over 使边界不精确）。
- 显示边界（蓝图四符号照准，与既有词表对齐）：
  - `not_applicable`（直连节点的 relay 层）=灰点，时长列「—」；
  - `unknown`（空心）=「未取证」（服务端已有中文词表 `layer-status.js:131-136`：通/不通/不适用/未取证，FE 也有 `probe-formatters.js:441-443`——直接 import，勿在 A 再造词）；
  - 从未探测节点：`layer_status` 整体为 null（`normalizeNodeLayerStatus(null)→null`），FE 兜底三空心 + 「上次确认 —」；
  - 层名用服务端 FAILED_LAYER_TEXT 同源：「管理链路/业务入口/relay 上游」——蓝图写「入口上游」，弃用。

## ③ B 事件流的实体口径

### BI6 ⚠️ type 中文词表必须补全，否则英文原词漏进驾驶舱
- 代码事实：`tasks-page.js:107-116 taskTypeLabel` 只映射 `init_alpine→初始化`、`probe_node→探测`，其余原样返回 `task.type`。服务端会产生的类型至少还有 `apply_system_template / apply_system_users / publish_proxy_config / full_stack`（server 端 grep 证实）。B 取「最近 12 条全类型」，这些会以英文蛇形串出现在驾驶舱。
- 建议措辞（对齐 nav 术语表 `app.js:817-853`），并把该函数移入 shared（B/任务中心/节点详情三处共用一份）：
  - `init_alpine → 初始化`、`probe_node → 巡检`（同步改任务中心筛选 option 与 all 处文案；strip 心跳也叫「巡检」，一个词）、`apply_system_template → 应用系统模板`、`apply_system_users → 应用节点账号`、`publish_proxy_config → 发布协议模板`（nav 称该实体「协议模板」，勿写「接入配置」）、`full_stack → 整机部署`；未知新类型=原样显示并给 `.tone-muted`，不静默不翻译。

### BI7 ⚠️ 事件流默认会被巡检噪声占满——连续 probe_node 批次折叠
- 推算：6 台 × 1h 巡检 = 每小时 6 条 `probe_node` 入流；B 容量 12 条 = 两小时流水，一次发布/初始化的真事件 2 小时就被挤出。
- 建议：连续同批 `probe_node`（同批次时间窗内）折叠为一行「巡检一轮 · 6 台 · 5 通 1 不通」；不通的那条照常单独成行置顶红。这是 FE 纯排序/分组策略，零后端。
- 命名：面板标题「任务活动」而非「事件流」——「事件流」是 phase 2 `/events` 的概念（product §1.2），现在叫它会让「查看全部」点进任务中心后名实不符。CTA=「去任务中心」。

### BI8 ⚠️ 截断/深链/空态三处口径要写明
- 12 条截断措辞：「最近 12 条」放面板头右侧（照蓝图）；
- 深链：任务中心**目前不支持 URL 参数**（tasks-page 无 URLSearchParams 读取，P1-4 深链仍挂账）——phase 1「去任务中心」只能是裸链接；若想要「看失败」直达，蓝图把「FE 读 ?status=failed 一行改动」列进本期（零新端点，不破 phase 1 约束），否则验收别写深链断言；
- 空态两态：`暂无任务活动`（store 健康且空）vs `任务记录读取失败`（hydrate/轮询失败，沿用 `getCollectionHealth` 模式 `runtime-store.js:209-211`）——「读不到≠没有」是 product §4-3 全站收口项，B 是新页面第一处示范位。

## ④ C/D/E 合并后的残留与死链

### BI9 ⚠️ 旧「控制摘要」的两个出口必须点名处理
- CTA 去留：现页有两枚 /nodes.html CTA（修复批后文案）：控制摘要头「进入节点清单」+ 节点预览头「去节点清单」。控制摘要面板被 C/D/E 替代后，**「进入节点清单」随面板删除，全站总览只留 F 预览表头一枚**（措辞统一「去节点清单」）。C 的 kv 行不带面板级 CTA，行内自链：SSH 行→`/settings.html` 或 `#` 复制命令? ——建议 SSH 行行内链「去设置」（新 nav 语义，6367bcc）；令牌行→`/tokens.html`；纳管地址行=只读+title 全值。
- 告警横幅归宿：现 `overview-inline-alert`「平台 SSH 还没完全就绪…去令牌页」在蓝图里未提去留——删则丢掉唯一行动指引，留则新结构无锚点。判定：**并入 A 队首作为系统级火情行**（「平台 · SSH 密钥未生成 · [去注册令牌]」，排序置顶，不参与节点排序函数），这也顺带满足 BI11 的「C 不必上移」。
- E 标题行并入「中转落地」时措辞写「中转落地国家 1」（现 mini 的 value=`含 relay 的国家数`，不写「中转链路 1」——会被读成 1 条链路）。

### BI10 ⚠️ C 的「健康」行与 strip 心跳重复，C 收缩为 3 行；「控制面/控制盘」词统一
- strip 已含「控制面●在线」（BI2 后的唯一心跳权威）。C 再放「健康」kv = 同实体两口径（healthz vs 人手扫 kv），违反本次会审反复强调的去重原则。C 定稿：`SSH 密钥 / 注册令牌(主) / 纳管地址` 3 行。
- 术语：C 面板名「控制面」与 strip/nav 同词；蓝图写「控制面 mini」照准，标题就用「控制面」，别出现「控制台」（sidebar h1「系统管理」是另一族问题，不在本蓝图范围）。

## ⑤ ≤900 排序 A→B→C→D→E

### BI11 ⚠️ 照准 A 最先；C 与 B 顺序取决于 BI9/B I10 的落点，定稿建议 A→B→C→D→E 成立
- 推理：手机值班链 =「哪里有火→我能不能处置」。若 SSH 未就绪告警已并入 A 队首（BI9），「平台可用性」的处置指引已随 A 给出，strip 第二行又携带巡检/任务/更新于心跳，则 B（任务活动）排在 C（三条配置事实 kv）之前成立，照准蓝图序。
- 若 lead 拒绝 SSH 进 A，则 C 必须上移到 B 前（否则手机上「处置火情要先知道的 SSH 状态」掉到第四屏）。二选一，不可两者都不要。
- D/E 手机端建议 `<details>` 默认收起（现 390 快照 docScrollH≈5100px，驾驶舱若再叠 5 段单列，值班者摸不到底）；F 预览表手机端保持已修的砍列版。

## 横切（不属于①-⑤但影响验收）

### BI12 ✅ 补丁策略照准，两处边界补进蓝图：F 表的补丁粒度、strip 失败态
- 「绝不整页 renderCurrentContent」正确（60s 整页重建会重置 F 表 cell-hover 面板与选中态）。补一句：F 预览表只 patch 状态单元格（`cell-hover-panel` 是行内复制件，整行重写=打开的悬浮面板闪没）；A 队列重排允许，但按节点 id 做 DOM 复用（否则 60s 一次焦点丢失）。
- strip 轮询失败口径（product §4-3 两态原则）：任一 GET 失败 → 计数保持旧值、「更新于」变灰并追加「上次更新失败 HH:mm:ss」，不得静默刷新时间戳冒充新鲜。60s 环是否含 `/tasks` 二义（蓝图 :33「三 GET」vs product 建议条件 15s）：phase 1 定稿 = 60s 环三 GET 不含 tasks，B 面板头自带「B 仅在手动刷新/在途任务时更新」口径由「更新于」统一盖戳即可，但 strip「任务▶在途 N」在其它操作员发起任务时会滞后——措辞用「在途(本机所见) N」或接受滞后并在验收注明，选前者。

### BI13 ⚠️ 验收口径两处修订
- 「5s 内答出着火多久」在 BI5 未做 b 方案时改问「红多久没被修/最后确认」；
- 加一条：「strip 分段条、strip 计数、A 队列三处数字在无新事件时 60s 内互相对账一致（同函数同源）」——这正是本次「运维感」重构的口径地基。

---
结论：**结构骨架（strip/A/B/C/D/E+F）照准**；实施前必须改蓝图文本的三处硬伤 = BI5（observed_at 口径）、BI4（火情 N 对账措辞）、BI9（SSH 告警归宿 + CTA 清册）；其余为措辞与边界条件。
