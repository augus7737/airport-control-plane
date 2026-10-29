# 01 · 总览页视觉/渲染诊断（overview）

- 评审人：critic-visual · 日期：2026-10-29 · 契约：docs/design-apple.md
- 环境：http://127.0.0.1:8125 `/`（index.html，data-page=overview）· 演示数据 6 节点/3 profile/2 分组/3 用户/1 令牌
- 取证：`scratch/visual-critic/overview-probe.mjs`（三视口几何/computed/WCAG/溢出/blur）、`overview-probe2.mjs`（分节/抽屉/active 样式）、`toggle-rule-check.mjs`（级联枚举）；数据 `scratch/visual-critic/*.json`；截图 `shots/overview-1440x900.png`、`shots/overview-390x844-m.png`、`shots/overview-768x1024.png`（headless --disable-gpu，主题=light 默认）
- 静态扫描：`public/styles/pages/overview.css` 零硬编码色、零 backdrop-filter、零裸 px 字号（仅 `border-top: 1px solid var(--line)` 一处合法发丝线）——纪律良好，问题集中在结构/级联/断点。

---

## V1 · Critical · 721–900px 平板带：15 个导航项摊成 1697px 横条，抽屉入口不存在
- 实测（768×1024）：`.sidebar` 753×171（static、overflowX:auto、scrollW 1241）；`#sidebar-nav` w=**1697**，nav-item 最右 right=1225（视口 753）→ 约 56% 导航被藏进横向滑动；`.mobile-nav-toggle` 仅在 `@media (max-width:720px)` 出现（primitives.css:1394,1431），768 带无抽屉。
- 叠加：overview.css:36-39 的"藏后两组"只作用于 `min-width:901px` → 768 时 配置发布/系统管理 全部露出，横条更长。
- 根因：primitives.css:1276 `@media(max-width:900px)` 把侧栏压成顶部一行（`.sidebar-nav{display:flex;flex-direction:row}`，`.nav-group{flex:0 0 auto}` :1332）但没有任何换行/抽屉策略；≤720 的抽屉模式（:1431 toggle、:1436 `.sidebar-nav{display:none}`）没有提前到 900。
- 修法：把抽屉模式上移到 `max-width:900px`（toggle 显示、`.sidebar-nav` 隐藏、`.mobile-nav-open` 展开时 `flex-wrap:wrap`），或该带允许 nav-group 两行换行并隐藏分组标签。
- 1440/390 两端导航均正常（390 走抽屉，probe2：toggle 文本「菜单」在 ≤720 生效）。

## V2 · High · 桌面端全页面可见的幽灵「菜单」按钮（级联 bug）
- 实测（1440×900）：`button#mobile-nav-toggle`（class=`button quiet mobile-nav-toggle`）box 189×30 @ y=94，computed display=flex（blockified inline-flex），位于 brand 与导航之间。
- 根因：`.mobile-nav-toggle{display:none}` 在 layout.css:52；`.button{display:inline-flex}` 在 layout.css:296——特异度同为 (0,1,0)，**同文件后者优先** → 隐藏失效。规则枚举见 `scratch/visual-critic/toggle-rules.json`。点击只切 `.mobile-nav-open` 类，而展开样式全在 ≤720 media 内 → 桌面点击无反应（死控件）。
- 修法：`button.mobile-nav-toggle { display: none }`（0,1,1）或 `aside.sidebar .mobile-nav-toggle{display:none}`；≤720 再恢复。这是壳层问题，**影响所有页面**，建议 lead 统一修。

## V3 · High · 节点预览表在 1440 桌面就需要横向滚动
- 实测：`.table-shell` clientW=1112 vs scrollW=**1133**（1440×900）；768：654 vs 951；390：306 vs 951（645px 内容隐藏）。
- 根因：overview.css:742-744 `.list-table-preview{min-width:860px}` + 列内容自然宽已超 1133；primitives.css:167-173 table-shell overflow-x:auto 只是把裁切转成滚动。总览是「预览」定位，却在首屏放全量表。
- 修法：预览表裁剪到 ≤6 关键列（状态/名称/地区/流量/健康/操作），删 min-width 860；≤900 换卡片式列表（nodes 页已有模式可复用）。

## V4 · High · 选中导航项对比度 3.2:1（低于 AA 4.5）
- 实测（light）：`.nav-item.active` = fg `rgb(0,122,255)`（#007aff）on bg `rgb(216,231,249)`（白 + rgba(0,122,255,.12) 药丸）→ **3.20:1** @13px/600。390 同族 3.4:1。
- 对照（同法计算，1440）：`.topbar .chip`/`.stat-label`/`.stat-foot`/`.panel-title p`/`.table-action-inline` = 5.07:1 ✓；`.stat-value`/`.panel-title h3` 16.83:1 ✓；`.nav-label` 4.7 ✓。
- 修法：浅色主题选中态文字改用 `--info-text #0040dd`（≈5.3:1），或加深药丸底色保白字；深色主题同检（#0a84ff on rgba .16 over #2c2c2e ≈3.4，同样不过）。

## V5 · Medium · 侧栏「设置」footer 不钉底，下方 ~450px 空白
- 实测（1440×900）：`.sidebar-nav-footer` box y=384..447；`.sidebar` h=900 → 下方 453px 空白；footer 漂在侧栏腰部。
- 根因：layout.css:29-34 `.sidebar-nav{flex:1 1 auto}` 撑满侧栏，但 `.sidebar-nav-main`（:36-40）无 `flex-grow`，footer（:42-46 `flex:0 0 auto`）只贴在 main 之后。
- 修法：`.sidebar-nav-main { flex: 1 1 auto }`（已有 min-height:0+overflow-y:auto，安全）→ footer 全站钉底。

## V6 · Medium · focus 网格左右失衡：左列底部 728px 死区
- 实测（1440×900）：`.overview-focus` 左列（待处理节点）h=790，右列（mini 卡×4+探测卡+国家列表）h=**1518**；`align-items:start`（overview.css:161-167）→ 左列下方空白 728px；节点预览表被推到 y=1949（整页 scrollH 2548 = 2.8 屏）。
- 修法：把国家分布/探测卡从右列挪去左列尾部补位，或 focus 改 `align-items:stretch` + 右列内部再分栏。

## V7 · Medium · 移动端顶部纵向吃掉 24% 视口 + 芯片行无滚动暗示
- 实测（390×844, mobile:true）：侧栏条 71px + `.topbar` **133px**（sticky）→ 首条内容从 y=335 开始；`.topbar-left` scrollW 686/clientW 366（约 47% 芯片不可见），`overflow-x:auto` + `scrollbar-width:none`（primitives.css:1509-1515）无任何滚动提示；无 scroll-snap。
- 修法：≤720 topbar 只保留「控制面在线」+计数芯（其余进抽屉或二级行）；`.topbar-left{scroll-snap-type:x proximity}` 或右缘渐隐 mask。

## V8 · Medium · 两条统计带共 8 卡，其中 6 卡是空值/占位（首屏密度错位）
- 实测（1440）：第一带 metrics-grid @y=161（节点总数 6 / 可用节点 **0** / 待初始化 **0** / 即将到期 **0**，22px 大数字）；第二带 @y=290 成本卡（月成本总额/闲置成本…demo 数据把 **"待补"** 渲染在 22px stat-value，overview-page.js:247+）。
- 修法：value=0/待补时降级为 13px muted 文案（「暂无」），22px 只留给有数值的卡；两带合并或第二带改单行 inline stats。

## V9 · Medium · 徽章类小文本对比不达标
- 实测：`.country-list-rank`（「TOP 1」）fg muted on muted-14% 底 = **3.88:1** @12px/600；`.overview-mini-label/note` 在 yellow-soft 底 4.63:1 贴线（再深一档就不合格）。
- 修法：rank 文字加深（如 #3a3a3c 级）；语义底上的文字统一用对应语义深色（--warning-text 已有）。

## V10 · Low · blur 配方与契约漂移（24px vs 20px）
- 实测：`.sidebar`/`.topbar` computed `saturate(1.8) blur(24px)`（layout.css:23-24, 235-236；注释 :13 还把契约错引成 24px）；design-apple.md §3 规定 `saturate(180%) blur(20px)`；modal/toast（feedback.css:143,225）用的是 20px。blur 位置本身合规（sidebar/topbar/modal-backdrop；panel/command-box=none ✓），仅数值漂移。
- 修法：layout.css 两处 24→20，或契约更新为 24（统一口径，防后续门禁打架）。

## V11 · Low · overview.css 死规则
- `.sidebar-foot`（overview.css:29-32）：DOM 无该元素（probe 实测 absent；壳层已改为 `.sidebar-nav-footer`）。
- `body[data-page="overview"] .workspace`（overview.css:169-173）：总览页 DOM 无 `.workspace`（三视口 querySelector 均 null；该类只在 terminal 页）。
- `.overview-shortcut*`（:350-399）本演示态 0 个渲染——条件渲染（空态才出），不算死，但首屏无快捷入口，留给 IA。
- 修法：删除前两组；shortcut 族加注释说明触发条件。

## V12 · Low · 「纳管地址」芯片显示半截 URL
- 实测（1440）：chip「纳管地址 http://192.168」w=218（strong#current-bootstrap-base w=148 处截断）——半截 IP 无信息量。修法：显示完整 host 或复制按钮，别用 ellipsis 断 IP。

---

## 通过项（免修）
- overview.css 零硬编码色值/零 backdrop-filter/零裸 px 字号（grep 全文件）；间距全部走 --sp/--r/--fs token。
- 1440 与 390 文档级无横向溢出（doc.scrollW=clientW）；390 抽屉链存在且 toggle 文案正确。
- blur 位置合规（仅侧栏/topbar/modal-backdrop）；panel/command-box 无 blur。
- 卡片圆角/描边/实色底符合 §4；panel-body 统一 --sp-5（实测 24px）。

## 修复优先级建议（给 lead）
1. V2（一行级联修复，全站点受益）→ 2. V1（平板带断点，primitives 一处）→ 3. V4/V9（对比度，token 级）→ 4. V3（预览表瘦身）→ 5. V5/V6（侧栏钉底 + focus 平衡）→ 6. 其余 Low。

## 附：WCAG 快照（light 主题，1440×900，祖先透明底合成后计算）
| 选择器 | ratio | 尺寸 |
|---|---|---|
| .nav-item.active | **3.20** | 13px/600 |
| .country-list-rank | **3.88** | 12px/600 |
| .nav-label | 4.70 | 12px/600 |
| .overview-mini-label（黄底） | 4.63 | 12px/600 |
| .country-list-meta | 4.57 | 12px/400 |
| .topbar .chip / .stat-label / .stat-foot / .panel-title p / .table-action-inline | 5.07 | 12px |
| .stat-value / .panel-title h3 | 16.83 | 22/17px |
