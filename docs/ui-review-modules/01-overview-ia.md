# 总览页（overview）IA/一致性/DOM 卫生会审 — critic-ia

- 日期：2026-10-29（HEAD=6367bcc，含 settings 页 + 侧栏 footer 导航 + F2 门控修复）
- 方法：Edge headless + CDP 实测。脚本 `scratch/ia-critic/overview-inspect.mjs`，实例 http://127.0.0.1:8125（6 节点/1 令牌演示数据），输出 `scratch/ia-critic/overview-1440x900.json`、`scratch/ia-critic/overview-390x844.json`（390 含抽屉展开前后两次快照）。只诊断，未改任何 src 文件。
- 说明：仓库无 `public/overview.html`，总览页 = `public/index.html`（`body[data-page="overview"]`，路由 `/`）。下文行号均为本次 HEAD。

## 发现清单

### I1 [P0] 总览页桌面端侧栏隐藏 8/14 个导航入口，footer「设置」却独自幸存
- 现象：1440×900 下「配置发布」「系统管理」两个导航组整体消失，footer 区的「设置」仍在；其他页面 14 项全部可见。同一站点在总览页的导航地图与其余 15 页不一致，用户从总览无法直达发布中心/接入用户/云厂商等 8 个入口（必须先跳节点清单再找回侧栏）。
- 实测：两 nav-group `display:none`、8 个 `.nav-item` `checkVisibility=false`（0×0 盒）；footer 组 `display:block`、「设置」盒 189×38 可见。证据 `scratch/ia-critic/overview-1440x900.json` nav 段。
- 根因：`public/styles/pages/overview.css:36-40` `@media (min-width:901px){ body[data-page="overview"] .sidebar .nav-group + .nav-group{display:none} }`。注释（:34-35）写的是「藏掉**后两个**导航分组」——那是只有 2 个业务组时代的意图；现在有 3 个业务组 + 1 个 footer 组，规则把业务组 2、3 全杀掉，footer 组因在独立容器（`shell-template.js:199 sidebar-nav-footer`）不被相邻兄弟选择器命中而漏网，形成「业务入口全藏、孤零零一个设置」的错位。
- 建议：三选一，按排序：① 删掉该规则（总览侧栏与其他页一致）；② 紧凑化只藏组标签（`.nav-label{display:none}`），14 项仍直达；③ 若坚持分组折叠，footer 组必须同权隐藏/显示，且给被藏组留「更多」展开入口。任何方案都应让「footer 设置」与各组的显隐规则同源。

### I2 [P1] 桌面端侧栏挂着「菜单」按钮（1440 也显示）
- 现象：1440×900 下侧栏品牌下方有一个 189×38 的「菜单」按钮；点击只切换 `mobile-nav-open` class，桌面端无任何视觉变化，按钮文案变「收起」后成为死控件。
- 实测：1440 快照 `drawer.toggleDisp="flex"`，`toggleBox 189×38 @x12,y94`（`overview-1440x900.json`）。
- 根因：层叠顺序事故——`.mobile-nav-toggle{display:none}` 在 `public/styles/layout.css:52-54`，而同文件 `:296-297` `.button{display:inline-flex}` 声明在后且特异度相同（按钮 class=`button quiet mobile-nav-toggle`，`shell-template.js:191`），后者赢。`primitives.css:1431-1434` 的移动端规则只是巧合同款。这与已修的 `[hidden]` 补丁（`base.css:5-8`）同族：作者级 display 互相压。
- 建议：把 `.mobile-nav-toggle{display:none}` 移到 `.button` 基线规则之后，或写成 `.sidebar .button.mobile-nav-toggle{display:none}`（特异度更高）。顺手：`setupMobileNavigation`（`app.js:1009-1013`）在宽屏应禁用。

### I3 [P1] 统计条缺「异常/降级」口径：首行三张 0 卡 + 6 台全待处理，数字自相矛盾
- 现象：演示数据 6 台节点全部处于异常态，但顶部状态条显示「可用节点 0 / 待初始化 0 / 即将到期 0」，没有任何一张卡反映「异常 6」；异常信息只在下一屏的「待处理节点」出现。首屏读数会误判「系统空转」。
- 实测：stats 快照 = 节点总数 6 / 可用 0（foot「0% 在线」）/ 待初始化 0 / 即将到期 0；attentionNodes=6 台、preview 徽章全 `badge-degraded`（`overview-1440x900.json`）。
- 根因：`public/js/pages/overview-page.js:189,192` 已计算 `risk`（degraded+failed），但 `metrics[]`（:199-228）没有放它；四张卡非 MECE（即将到期是正交维度）。另 foot「0% 在线」与 label「可用」术语漂移（:208-213）。
- 建议：第二张改「可用」之外补「异常」卡（risk 现成）或把「待初始化」换成「异常」；foot 统一用「可用」措辞（如「x/6 可用」）。同时注意第 2 行成本卡空值口径不一致：月成本/闲置成本缺值渲染「待补」（:254,:265）而到期成本缺值渲染「0」（:276）——「0」会被读成「算出来是零」。

### I4 [P1] 同一批节点在总览页重复出现 3 次
- 现象：「待处理节点」（6 条）、「最近活跃节点」（3 条）、「节点预览」表（6 台）三块内容实体完全重叠：attention 6 = preview 6（本次数据下逐台相同），recent 3 ⊂ preview 6。一屏内同一批机器被介绍三遍。
- 实测：`attentionNodes` 与 `previewNodes` 集合相等；`recentEvents` 为前 3 交集（`overview-1440x900.json`）。代码：`overview-page.js:392-403`（recent=sortedNodes[0:3]）、:516（preview=sortedNodes[0:6]）、:297-356（attention 排序后也常与最近活跃头部重合）。
- 建议：三选其二——attention（问题驱动）+ preview（台账预览）保留，删掉 aside 里的「最近活跃节点」（其信息已被 preview 表按同一排序覆盖，:510-511 排序函数同一个）；或让 recent/preview 互斥（preview 排除已进 attention 的节点）。

### I5 [P1] 顶栏 chips 与页内「控制摘要」卡重复展示同一实体，且口径不同
- 现象：顶栏「SSH 密钥 待生成」↔ 控制摘要「接管状态 待生成」；顶栏「注册令牌 本地演示批次」（令牌名称）↔ 控制摘要「注册令牌 1 条 + 主令牌 9a54f••••dc81」（数量+掩码）。同一实体两处处、两种口径。另有静态摆设「控制面 在线」「环境 本地控制面」。
- 实测：chips 快照 `["环境本地控制面","控制面在线","注册令牌本地演示批次","纳管地址…","SSH 密钥 待生成"]`；minis 快照对应。代码：`shell-template.js:146-162`（chips，overview/nodes/tokens 三页注入，`provisioning-modals.js:97-99`）；`overview-page.js:366-391`（minis）。`#service-state` 仍无任何更新方（全仓 grep 仅模板 :148 一处；上轮 F6 未修）。
- 建议：总览页去掉 topbar provisioning chips（页内控制摘要已覆盖且更详），或反向：控制摘要删「接管状态/注册令牌」两格；`#service-state` 接 /healthz 或删除。

### I6 [P2] 自动巡检卡同一页双重标注：「已启用」出现两次、「待机/空闲」并存
- 现象：section 标题行右侧徽标「已启用」+ 巡检卡内 badge 又一个「已启用」；卡内 badges「待机」与 metric「当前状态 空闲」同义并存。
- 实测：`probeSection = {headSpan:"已启用", badges:["已启用","待机"], state:"空闲"}`。代码：`overview-page.js:445`（head span=badge）与 :454（卡内 badge）输出同一个 `probeScheduler.badge`；:79 `stateLabel`（空闲）与 :158 `runningLabel`（待机）语义重复。
- 建议：head span 改为区间说明（如「调度器」）或删；「空闲/待机」二选一统一词表。

### I7 [P2] 同一页术语打架（导航语义对齐失败）
- 「节点清单」（nav `app.js:822`）vs「台账」（`overview-page.js:414`「进入台账」、:591「完整资产台账」）vs「查看全部」（:595）：同一链接 `/nodes.html` 实测两种文案（dupLinks 快照 `["/nodes.html",["进入台账","查看全部"]]`）。
- 「运维终端」（nav→`/terminal.html` 批量）vs attention 动作「终端」（→`/shell.html?node_id=` 单机）：同一个词指两个不同目的地（`overview-page.js:555`）。
- 「去令牌页」（:437）/「前往令牌页创建」（:376）vs nav「注册令牌」：第三种称呼。
- 「降级」（`core-formatters.js:9` statusText，预览表/事件用）vs「状态退化」（`overview-page.js:327` attention 标签）：同一状态两个名字。
- 建议：给 nav 标签建一份术语表（label→URL 一对一），页内所有 CTA 文案引用同名词；「终端」类动作统一为「Web Shell」或「单机终端」与「批量终端」。

### I8 [P2] DOM 卫生：总览页 ~67% 的节点不可见（F1 复查：未被 settings 加重，仍全额付费）
- 现象/实测：`domTotal=1753`；隐藏 modal 子树 **516 元素（29.4%）**——manual-modal 221 节点/50 控件/内部高 2387px、asset-modal 219/48/2440px、enroll 51/11、token 25/7；in-flow 不可见元素 576（大头是每单元格复制的 `.cell-hover-panel` 悬浮详情面板）；零尺寸 78（桌面）。即真正可见元素约 660 个。
- F1 复查结论：另一 AI 的 settings 改动（`page-render-runtime.js` +5 行）只是 `renderSettingsPage/setupSettingsPage` 接线，**未新增挂载模板**；`shell-template.js:285-288` 仍是每页 4 个 modal。但总览页照旧为它们付出布局与内存成本。
- 建议：modal 模板按页白名单挂载（总览页至少可不挂 asset/manual，或全部懒挂载）；cell-hover 面板改单例浮层由 JS 现填（nodes 页同样受益）。

### I9 [P2] 移动端：预览表横向滚动 3.1 倍、8 张统计卡前置堆叠
- 实测（390×844）：`table-shell` clientW=306 / scrollW=951（`overflow-x:auto`）——「紧凑预览」实际比台账还宽（6 列：节点/状态/公网地址/配置/资产/操作，`node-table.js:360-363`）；下限 `overview.css:742-744` `.list-table-preview{min-width:860px}`。桌面 1440 也出现 21px 内滚（clientW 1112 < scrollW 1133）。`@720` 断点（:793-796）把 8 张统计卡变 1 列，主内容前堆 8 屏卡片。
- 建议：preview 变体砍到 3-4 列（节点/状态/操作），公网地址/配置/资产交给 cell-hover 或详情页；移动端统计条改 2 列或合并（状态 4 卡 → 1 张「6 台 · 0 可用 · 6 异常」摘要）。

### I10 [P3] 总览页 CSS 里约 180 行死规则
- 证据：`overview.css` 中 `.page-hero/.console/.bootstrap-command-*`（:78-130、:785-791——hero 只在 nodes 页渲染，`provisioning-modals.js:93-95`）、`.workspace`（:169-173、:771-773——总览不渲染该容器）、`.detail-kv/.kv-row`（:194-210）、`.stage`（:212-225）、`.overview-shortcut*`（:350-399、:835-837——renderOverview 无生成点）、`.sidebar-foot`（:29-32；`layout.css:106-207` 同族——模板已不渲染 sidebar-foot，全 public/js 零命中）。均为历史改版遗留。
- 建议：随下轮构建跑一次「选择器→生成点」对账删除；`.sidebar-foot` 属全局死 CSS（layout.css 一并清）。

### I11 [P3] 移动端抽屉：无 Esc/外点关闭，footer「设置」藏在抽屉滚动底部
- 实测：390 打开抽屉后 sidebar 高 651px，`sidebar-nav-footer` 在 y=574（`max-height:min(70vh,560px)` 内需要滚到最底才见到唯一的新入口「设置」，`overview-390x844.json` drawerOpened）。代码：`app.js:1009-1013` 只绑 click，无 keydown/外点/焦点管理（对比主题菜单有 Esc：`theme-preference.js:339-345`）。
- 建议：抽屉加 Esc/外点关闭与焦点圈定；「设置」在 ≤720 顶栏另给入口或并入抽屉顶部。

### I12 [P3] 标题层文案与实际内容错位
- 侧栏 brand h1「系统管理」（`shell-template.js:186`）与导航组「系统管理」（`app.js:838`）同名不同义；总览 subtitle「先看控制面当前状态，再看节点进入平台后的主链路」（:185）与实际模块顺序（统计→待处理→控制摘要→预览，无「主链路」呈现）对不上；控制摘要说明「把接管能力、最近变更和国家覆盖收在同一列」（`overview-page.js:412`）——面板不是列、也没有「最近变更」（是「最近活跃节点」）。
- 建议：文案随 I4/I5 的模块取舍一并改写，避免「说明文字描述的是不存在的结构」。

## 上轮 F1/F2 在总览页的状态
- F2（details 关闭态面板占盒）：门控已生效（`primitives.css:451-454` `.node-row-menu:not([open]) .node-row-menu-panel{display:none}`），总览页 detailsHit 无泄漏；本次实测桌面/移动均无残留。✔
- F1（每页 4 modal 全量挂载）：仍在，未因 settings 加重（见 I8）。

## 方向种子（供逐模块会审后续页复用）
1. **导航一致性宪法**：显隐规则只在壳层一处定义（组级），页面级 CSS 不得再碰 `.nav-group`；footer 区与主组同权对待。改后 nodes/releases 等页的「回到总览才能看到全部导航」问题自然消失。
2. **总览 = 异常驾驶舱**：统计条补齐异常口径（I3），三块重复实体收敛为「异常队列 + 台账预览」两块（I4），控制摘要与顶栏 chips 二选一（I5）——总览页一屏内「每台机器出现一次」为设计约束。
3. **术语表落地**：nav label 作为唯一词源，页内 CTA/徽章/状态文案引用之；「台账/终端/令牌页/降级/待机」类漂移在后续每模块会审按同一术语表验收。
