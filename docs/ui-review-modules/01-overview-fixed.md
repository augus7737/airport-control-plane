# 总览模块会审修复记录 — lead（2026-10-29）

三方报告：01-overview-visual.md (V1-V12) / 01-overview-motion.md (M1-M7) / 01-overview-ia.md (I1-I12)。
合并去重后按模块实施，全部经 1440×900 / 768×1024 / 390×844 三档 CDP 实测复验。

## 已实施

| 条目 | 修复 |
|------|------|
| I1(P0) | 删除 overview.css 的 `.nav-group + .nav-group` 隐藏规则——总览侧栏与其他 15 页一致，14 项全可达 |
| I2/V2 | `button.mobile-nav-toggle{display:none}` 特异度压过 `.button`；桌面幽灵「菜单」按钮全站消失（实测 1440 display:none） |
| V1(Critical) | 抽屉模式从 ≤720 上移到 ≤900，删除 721-900「导航摊成一条」的顶行模式（768 实测 nav 1697px 溢出→现抽屉开合正常） |
| I11 | 抽屉补 Esc 关闭 + 外点关闭 + 焦点回钮（实测 keydown Escape → display:none） |
| I11/M5 | 抽屉打开补 fbFadeUp 150ms 转场；「设置」footer 移到抽屉顶部（实测 footerAboveMain=true） |
| V5 | `.sidebar-nav{flex:1}` + `.sidebar-nav-main{flex:1}`——footer 钉底（实测 y 821→贴 888 线） |
| V4 | `.nav-item.active` 文本换 `--info-text`（#0040dd，对比 ~5.4:1 AA 过） |
| V10 | sidebar/topbar blur 24→20px，对齐 design-apple §3（含注释错引） |
| M4 | `.stat-rail span` 加 width transition（上轮 M10 补落地） |
| M2 | table-action-primary hover 换 accent 16% color-mix（原 Δα0.02 不可见） |
| M3 | table-action-inline 补 color transition + :active scale |
| M6 | ≤900 nav-item 44px、toggle 44px；≤720 行内动作 34px |
| M1 | 总览顶栏「刷新」按钮（id=page-refresh→renderPage）+ 全站「更新于 HH:mm:ss」芯片（实测点击后时间戳前进、数据重载） |
| F6/I5 | `#service-state` 接 /healthz 真实探活（60s 定时，失败置红「离线」）；总览页不再挂 provisioning 芯片（控制摘要独揽，去双口径） |
| I3 | 统计带第二行「待初始化」→「异常节点」(risk 现成)；「x/y 可用」统一口径；到期成本缺值→「待补」，齐全且无到期才 0 |
| V8 | 0/待补 占位值降字号弱化（.stat-value.is-muted，实测 4 格生效） |
| I4 | 删除「最近活跃节点」aside 块（与待处理/预览三重重复收敛为二） |
| I6 | 巡检卡去重：head 徽标 + 「待机」badge 删，状态读数只留「当前状态」 |
| I7 | 术语表对齐：状态退化→降级、终端→Web Shell、进入台账/查看全部→进入节点清单/去节点清单、去令牌页→去注册令牌 |
| I12 | 侧栏 brand h1「系统管理」→「机场控制面」（消除与导航组同名歧义）；总览副题与控制摘要文案改写到实际模块 |
| V3/I9 | 预览表：桌面去 min-width:860、收紧内边距、公网地址列可折行（实测 1440 1133>1112 → 1127=1127 零内滚）；≤900 藏公网地址/配置列，≤720 再藏资产列（390 实测 306=306 零内滚，951→306）；移动端统计带 2 列 |
| V7 | ≤720 顶栏芯片行整行隐藏（手机首屏归还 ~24% 视口） |
| V12 | 顶栏芯片长值省略号收尾 + 纳管地址 title 悬浮全文 |
| I10/V11 | overview.css 死规则清理 ~170 行（page-hero/console/bootstrap-command*/workspace/detail-kv/kv-row/stage/overview-shortcut/sidebar-foot 族），生成点逐一 grep 对账 |
| 幽灵宽度(新发现) | cell-hover-panel 关闭态从 opacity:0 改 display 门控（allow-discrete+@starting-style 保淡入）：390 表壳 scrollW 481→306、桌面 1133→1127，真鼠标 hover 复验面板照常弹出（display:block opacity:1） |

## 挂账（不动，按路线图归后续模块）
- F1 弹窗模板懒挂载（总览隐藏 modal 子树 516 元素）→ 全局重构窗口
- cell-hover 面板单例化（每格复制的浮层 DOM）→ 节点列表模块
- M7 fbShimmer 骨架接线（骨架 CSS 已备，页面加载路径未接）→ 各列表页模块
- V6 左列下方留白（结构性平衡，待用户看完 I4/I5 收敛后的实际效果再定）
- I12 之「说明文字与模块顺序」二次校准（视用户反馈）

## 复测工件
- scratch/lead/verify-overview.mjs（三档全量断言）
- scratch/lead/micro-cols.mjs（表壳溢出元素定位 + 真 hover 验证）
- scratch/lead/verify-shell-pages.mjs（nodes/settings/tasks 768 壳层抽查）
- 测试基线不变：347 tests / 343 pass / 4 known Windows failures
