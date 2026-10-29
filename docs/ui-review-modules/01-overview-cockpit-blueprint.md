# 总览重排蓝图：运维驾驶舱（phase 1，纯前端零新端点）— lead

用户取向：监控驾驶舱式；骨架随后跟进（总览先定调）。数据底料见 01-overview-ops-data.md（product 盘点）。

## 设计语言基调（与现契约的关系）
- 从「SaaS 卡片首页」→「值班驾驶舱」：一条状态带 + 左火情右面板 + 底部台账；
- 密度优先：kv 行代替大卡；数字用等宽；红黄绿只用于"需要行动"的对象；
- 实时感：60s 自动轮询 + DOM 槽位补丁（不整页重建、不重放入场动画）；
- 遵守 design-apple：tokens-only、blur 白名单不变、spring 曲线不变。

## 结构（≥901px）
```
┌ cockpit-strip（通栏状态带，单行 ~64px，panel 底 + 发丝线）
│  舰队分段条(6格红绿灯,active绿/degraded黄/failed红/new灰) · 节点6 可用1 降级5 失败0 ·
│  控制面●在线 · 巡检○待机 下轮18:30 · 任务▶在途0 · 更新于18:12:44 · 60s自动刷新脉冲点
├ 左列 1.35fr ── 右列 0.85fr（沿用 .overview-focus 网格）
│  A #cockpit-alerts 火情队列：紧凑行＝名称｜三层红绿灯(管理链路/业务入口/入口上游,
│    状态 ready通=绿 unreachable不通=红 na=灰点 unknown未取证=空心)｜问题 pill｜
│    红多久了(layer_status.observed_at 相对时间)｜[Web Shell][详情]
│    Top6，排序沿用 buildOverviewAttentionItems。
│  B #cockpit-events 事件流：appState.tasks 取最近 12 条（store 已全量排序）＝
│    HH:mm:ss｜type 中文标签｜节点名｜status pill(失败置顶红)；空态「暂无任务活动」。
│  ─────────────  C #cockpit-control 控制面 mini：4 行 kv（健康/SSH/主令牌/纳管地址）
│                 D #cockpit-cost 成本驾驶舱：4 行 kv 等宽数字（月总/闲置/7d到期/缺失），
│                   替代旧 8 卡两排
│                 E #cockpit-geo 国家覆盖（现 compact 保留）
└ F 节点预览表（保留现修复版；不新增列）
```
≤900：strip 折两行（舰队条+计数｜心跳）；A→B→C→D→E 单列，火情永远最先；F 保持。

## 数据与刷新
- 首帧零新增请求：strip/A/B/C/D/E 全部来自 hydrate 已有 store（nodes/probes/tasks/platform-context/costs）。
- 轮询环（仅 overview 页）：每 60s = GET /nodes + /probes + /platform-context（3 个内存读 GET）；
  /tasks 不挂定时器（/operations 教训）——在途任务存在时条件 15s 刷 /tasks?status=active 级轻量端点，
  若该端点不存在则本期退化为「仅在手动刷新时更新 B」（product §3 口径）。
- 补丁策略：每槽独立 render → innerHTML 替换 + 签名 diff（JSON of 相关字段），无变化不写 DOM；
  绝不整页 renderCurrentContent（保留滚动位置与选中态）。
- 心跳视觉：strip 右侧一个 60s 呼吸脉冲点（CSS 循环 2s scale，reduced-motion 关），轮询失败→strip 左端
  「●在线」变红「离线」（复用 F6 通道）。
- 手动「刷新」按钮保留（顶栏 actions），点击 = 立即跑一次轮询环 + 重盖章。

## 移除/替代
- 旧 metrics-grid 两排 8 卡 → strip（状态 4 数）+ D 成本 kv。
- 控制摘要 4 格 mini-grid → C 四行 kv（接管/令牌/国家/中转：国家+中转并入 E 标题行）。
- 「待处理节点」面板头 → A 火情队列头（并入 strip 异常计数）。

## 挂账 phase 2（用户验收 phase 1 后）
- sparkline 趋势（需服务端有界参数 ?hours=24，S）进 strip 下方细带；
- 骨架跟进：全站顶栏加舰队迷你条 + 侧栏状态点；
- 后端缺口按 product §2 排期（事件流/告警聚合 S-M 优先）。

## 验收口径
- 「30 秒扫一眼」测试：打开页面 5s 内能答出——几台机器/哪里着火/着火多久/控制面活着吗/下一轮巡检啥时；
- 桌面 1440 一屏内 strip+A+C 无滚动；
- 60s 轮询后 DOM 节点数不增长（防泄漏），列表无闪跳。
