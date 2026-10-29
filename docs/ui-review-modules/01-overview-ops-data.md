# 总览页「运维驾驶舱」数据底料盘点 — product

- 日期：2026-10-29
- 基线：HEAD `4060701`（含总览会审修复批 `7a15122`；M1 首帧门控已在 `page-render-runtime.js:184-189` 落地，轮询重渲染不再重放入场动画）
- 方法：源码级只读盘点（`src/http/routes/**`、`src/domain/**`、`src/runtime/**`、`public/js/**`），全部结论带行号；未起浏览器实测响应体大小（体积结论由 store 上限推算）
- 用途：为总览页驾驶舱重排（ia 种子 A/B 讨论）提供数据可得性、服务端开销与轮询预算依据；不改 src
- 关联：`01-overview-ia.md`（结构诊断）、`01-overview-fixed.md`（已修批）；本文只回答"数据从哪来、多贵、多久拉一次"

---

## 0. 先说三个决定轮询策略的架构事实

1. **首帧是 21 连发**：`runtime-api.js:358-425 hydrateRuntimeStore()` 每页加载并发 21 个 GET（nodes/tasks/probes/diagnostics/operations/tokens/…/costs×5/platform-context）。所有页面（含总览）**已经在内存里有全量集合**（`runtime-store.js`），总览多数卡片零新请求即可取数。
2. **`refreshRuntimeData()`（runtime-api.js:291-356，20 个并发 GET）不能直接挂总览定时器**：其中 `/api/v1/operations` 返回上限 **1000 条整条操作含每目标 stdout**（`server.js:121-124` operationHistoryLimit、`operations.js:21-30` 不裁剪 targets），是全站最大响应体；把它按 15s 级别轮询到 6-8 台的低配 VPS 上是纯浪费。驾驶舱需要**按块分频轮询**（§1 各端点建议）。
3. **读端点几乎全是内存读，贵的是体积不是计算**：nodes/tasks/probes/costs/metrics 的 GET 都是 Map/数组序列化；唯二带 IO 的是 `platform-context`（每次 `stat()` SSH 私钥，`domain/platform/ssh.js:381` 附近）和 `nodes`/`tasks` GET 里附带的 `reconcileTaskStoreFromOperations()`（内存 O(n) 扫描，`nodes.js:50`、`tasks.js:22`）。所以轮询频率的约束主要是响应体字节数与连接数，不是 CPU。

store 上限速查（决定历史数据可见深度）：

| store | 上限 | 证据 |
|---|---|---|
| tasks | 200 条 | `domain/tasks/store.js:234` |
| probes | 500 条 | `domain/probes/executor.js:1334` |
| operations | 1000 条 | `server.js:121` |
| metrics 原始 samples | **全 fleet 共 40 条**（≈30-40 分钟窗口） | `domain/metrics/collector.js:325-326` + `server.js:3839 metricSampleLimit:40` |
| metrics hour buckets | 30 天，按小时×节点 | `collector.js:344-355 pruneBuckets` |

---

## 1. 已有/可得端点清单

### 1.1 节点与状态（驾驶舱第一数据源）

**`GET /api/v1/nodes`（`nodes.js:49-58`）** — 全 store 记录按 `registered_at` 倒序，无投影。单条字段（`domain/nodes/records.js:960-1003`）：

- 状态面：`status`（new/active/degraded，只看管理链路，`probes/executor.js:1030`）、`health_score`、`layer_status{management, business_entry, relay_upstream + failed_layer + reason_code + observed_at}`（`probes/layer-status.js:107-127`）→ **分层红绿灯与"红多久了"（observed_at）已经在 payload 里**
- 时间面：`registered_at`、`last_seen_at`、`last_probe_at`
- 台账面：`facts{hostname, os_*, arch, public_ipv4/6...}`、`labels{provider, region, role}`、`provider_id`
- 商业面：`commercial{expires_at, auto_renew, bandwidth_mbps, traffic_quota_gb, traffic_used_gb(手工维护), billing_cycle/amount/currency, overage_price_per_gb}`（`records.js:396-436`）
- 链路面：`networking{relay_node_id, entry_region, relay_region, route_direction...}`、`management`、`endpoints{management, business_ingress, service_listen}`

开销：6-8 台约数十 KB/次 + reconcile 副作用。现有消费者：全部页面（hydrate）；总览状态条/国家统计/attention（`overview-page.js:182-275, 283-356`）。
**建议轮询：60s**（状态驱动页的心跳；`layer_status.observed_at` 让"异常持续时长"零成本可得）。

**`GET /api/v1/probes`（`probes.js:12-18`）** — 上限 500 条：`probe_type / status / latency_ms / observed_at / reason_code / failed_layer`；`?node_id=` 过滤。**节点延迟趋势 sparkline 可以直接用它**（500 条 ÷ 6-8 台 ≈ 每台 60+ 条 ≈ 几小时窗口，视巡检频率）。消费者：节点详情、任务/总览的最近探测。
**建议轮询：60s（与 nodes 同拍）；不单独提频**——巡检本身默认 1h（`server.js:160-168` AUTO_PROBE_INTERVAL_MS=3600000 + jitter + 最小间隔保护），轮询再快数据也不变。

**`GET /api/v1/platform-context`（`platform.js:140-143`）** — `probe_scheduler{enabled, running, interval_ms, batch_size, min_probe_gap_ms, jitter_ms, next_run_at, last_run_at, last_finished_at, last_run_summary, last_error}`（`runtime/probe-scheduler.js:38-50, 213-223`）+ `ssh_key{status...}` + `sing_box_distribution{...sync_status, last_sync_at}`。**自动巡检调度状态就在 `probe_scheduler` 里**，总览巡检卡已消费（`overview-page.js:67-172`）。开销：每次 fs `stat()` 私钥。
**建议轮询：60s**（更新"下次巡检时间"倒数）；下限 30s（含 fs stat，别更低）。

**`GET /healthz`（`server.js:3594-3601`）** — `{ok, service, time}`，无鉴权、开销极小。现状：shell 层已 60s 轮询更新侧栏"控制面 在线"（`page-render-runtime.js:59-72, 179-181`，F6 已修）。
**建议轮询：维持 60s，驾驶舱复用现通道，不加第二份。**

### 1.2 任务流

**`GET /api/v1/tasks`（`tasks.js:21-26`）** — 全 store（上限 200）排序返回；字段含 `type/title/status/created_at/updated_at/node_ids/targets[]{status, transport_kind, output, error}`。"最近任务/失败堆积"直接可得；**"失败率"没有端点**，需要聚合（见 §2-2）。
消费者：任务中心（仅当存在 `queued/running` 时 15s 轮询，`tasks-page-actions.js:3, 296-308`）、总览 attention。
**建议轮询（总览）：条件式 15s——仅当上一拍存在 queued/running 任务，否则不轮询**（照抄任务中心模式）；无在途任务时任务区只在首帧 + nodes 60s 拍顺带刷新。

**`GET /api/v1/operations`（`operations.js:21-30`）** — 批量操作史（上限 1000），**含完整 targets 输出，全站最重 payload**；`?node_id=` 只筛记录不裁剪。
**建议：总览不进任何轮询环**；驾驶舱若需要"最近操作"，首帧取，或等 §2-1 的有界事件端点。

### 1.3 指标与 sparkline（能出，但要加一个参数）

**`GET /api/v1/metrics`（`metrics.js:40-58`）** — 返回四件套：

- `buckets`：小时×节点聚合（30 天保留），含 `sum_/max_/last_{cpu_used_pct, loadavg_1m, disk_used_*, ...}`、`net_rx/tx_bytes` 的 first/last（→ 小时流量差）、`max_proc_total`、`oom_kill_seen`（`collector.js:240-300`）
- `samples`：原始 5 分钟采样（`status==="success"` 过滤，`limit` 默认 40 上限 200），但**原始 store 全 fleet 合计只留 40 条**
- `failures`：最近 10 条采集失败（"读不到"与"没有"分开——驾驶舱可复用这个口径）
- `scheduler`：采集调度状态（`runtime/metrics-scheduler.js:104-110`）
- 采集节奏：每 5min ± 15s jitter 逐台 SSH 脚本（`server.js:170-178`），30s 超时

**Sparkline 结论：能出，组件与数据都有。** 监控页已用 CSS bar 画小时 sparkline（`metrics-page.js:89-131 .metric-spark`，含 OOM 芯片 `:218`），ECharts 已 vendor（仅中转拓扑用）。总览要"每节点 CPU/流量 24h 迷你图"，数据源就是 `buckets`。
**但注意**：不带 `node_id` 的 GET 返回**全部节点 × 最多 30 天** buckets（6-8 台 × 720 小时 ≈ 数千 bucket 对象），是轮询杀手。出路：

- (a) 给端点加 `?hours=24`（或 `max_buckets=`）有界参数——服务端一行 filter，成本 **S**；
- (b) 总览按节点逐个 `?node_id=` 拉——请求数 ×N，不如 (a)。

**建议轮询：60s（仅当 sparkline 块挂载且走 (a) 有界参数）**；数据 5min 才变，300s 也完全够。`POST /metrics/collect`（手动采集）昂贵（SSH），绝不进定时器。

### 1.4 成本（内存计算，零 IO）

- **`GET /api/v1/costs/summary`（`costs.js:9-15`）** — 已是一屏小驾驶舱：`node_count / active_node_count / idle_node_count / cost_missing_node_count / unlinked_provider_node_count / invalid_cycle_node_count / totals_by_currency / idle_monthly_cost / expiring_7d_*`（`domain/costs/summary.js:147-164`）。总览成本卡行已消费（`overview-page.js:230-273`）。
- **`GET /api/v1/costs/nodes`** — 每节点月成本折算 + `expires_at/traffic_quota_gb/traffic_used_gb`（`calculator.js:220-240`）→ "最近到期榜"可用（ia.md 2.19 说厂商页缺的列，数据源就是它）。
- `/costs/providers`、`/costs/releases`、`/costs/access-users`：总览用不到。

**建议轮询：300s**（成本只随台账编辑变化，编辑后现有 mutation 流程已顺带刷新 store）。

### 1.5 计数类（总览只数数，不用轮询）

`/bootstrap-tokens`（含 `expires_at/max_uses/uses`，`domain/bootstrap/tokens.js:65-156`）、`/access-users`、`/config-releases`（**有界投影已做**：`config-releases.js:15-22 projectConfigReleaseForList`，注释明说整表含凭证渲染面）、`/proxy-profiles`、`/node-groups`、`/providers`。hydrate 已在 store；计数与"最近发布状态"首帧 + mutation 事件刷新即可。
**建议轮询：不轮询**；若要"最近一次发布时间/状态"常驻芯片，单独 300s 拉一条 `/config-releases`（有界）即可，禁止为此刷 `refreshRuntimeData`。

---

## 2. 运维想看、后端没有的数据

| # | 运维想要 | 现状缺口 | 实现成本 |
|---|---|---|---|
| 1 | **统一事件流**（近 24h 控制面时间线：纳管/初始化/发布/探测转红/令牌临期/采集失败） | operations(1000)/tasks(200)/probes(500) 三个 store 语义各异，客户端拼排序口径不正；`/operations` payload 太重不能白拿 | **S-M**：只读派生端点 `GET /api/v1/events?since=&limit=`，从三 store 归一化 `{at, kind, node_ids, severity, title, link}`；不动写入路径。真持久化事件模型才是 L |
| 2 | **告警聚合 + 失败率**（现在几台红、红多久、每台最近 24h 探测失败率；无静默） | `layer_status` 只有最新快照（时长可从 `observed_at` 推但没人算）；probes 原始记录在内存但没有聚合出口 | **S-M**：`/api/v1/nodes` 加服务端派生 `status_since` 与 24h 失败率字段，或独立 `GET /api/v1/alerts`。静默/订阅机制是 L |
| 3 | **订阅/分享使用度**（每条 `/sub/:token` 最近拉取时间、次数——"这线路到底有没有人用"） | 后端零统计；服务路径（`server.js:3639`）不计数 | **S**：内存计数 + 惰性持久化（store 已有原子写模式），总览/access-users 展示 |
| 4 | **流量额度自动对账**（`commercial.traffic_used_gb` 纯手工，`calculator.js:166` 只回显） | metrics buckets 已有每节点小时 net_rx/tx 差值（`collector.js:285-290`），两条链没接 | **S-M**：按计费周期聚合 bucket 差值回填成本视图；先定口径（网卡计数含管理流量与否） |
| 5 | **拓扑健康一屏**（入口→中转→落地三段各自红绿） | 关系在 `networking.relay_node_id/route_direction`、分层结果在 probes `relay_upstream/business_entry`，但没有按边组装的出口；routes 页从 nodes 现场拼 | **M**：派生 `GET /api/v1/topology/health`（边数组 + 每边最近层探测状态），数据全现成，纯组装 |
| 6 | **sing-box 是否在监听**（进程活着 ≠ 管理链路通） | collectors 已回 `listeners[]`（address+process，`collector.js:78-87`），未与期望端口（`endpoints.service_listen`）对账进状态语义 | **S**：前端对账出 badge；服务端固化口径 M |
| 7 | **活跃 shell 会话数**（谁挂着哪台） | `shellSessionStore` 在内存，但 GET 只有单会话 `:id`（`shell.js:51`），无列表 | **S**：`GET /api/v1/shell/sessions` 摘要投影（id/node/created/last_active，不含输出） |
| 8 | **证书/Reality 到期** | 配置里有证书材料，后端不解析到期日 | **L**（渲染面解析 + 存储） |
| 9 | **探测历史小时桶**（超过 500 条原始深度的失败率趋势） | roadmap 已挂账（A2；probes.json 仍是单文件） | **M**（照 metrics bucket 模式抄） |

---

## 3. 运维驾驶舱信息层级（一页）

### 30 秒扫一眼 —— "系统活着吗、哪里坏了"

| 块 | 数据端点 | 状态 |
|---|---|---|
| 状态条：可用 / 异常 / 待初始化 / 即将到期 | `/nodes`（status、health_score） | ✅ 已有卡（异常口径 7a15122 已修） |
| 每节点分层红绿灯（管理/业务/上游 × 红多久） | `/nodes.layer_status`（含 observed_at） | 数据现成，展示新做（S） |
| 控制面心跳：在线 + 巡检下次跑 + 采集下次跑 | `/healthz`（已 60s）+ `platform-context.probe_scheduler` + `metrics.scheduler` | 前两个已有；`metrics.scheduler` 只在监控页可见，挪进总览是纯搬运 |
| 告警队列 Top3（带"终端/详情"动作） | `buildOverviewAttentionItems`（`overview-page.js:283-356`） | ✅ 全站最好结构，提到首屏第一块（ia 种子 A） |

**请求预算：3 个 GET（nodes / platform-context / healthz）+ 首帧 hydrate 已有数据，60s 一轮。**

### 5 分钟要看 —— "坏在哪、贵在哪、最近干了什么"

| 块 | 数据端点 | 状态 |
|---|---|---|
| 降级节点钻取：failed_layer/reason_code/最近探测 | `/nodes` + `/probes` | 数据现成 |
| 每节点 24h CPU/流量 sparkline（复用 `.metric-spark`） | `/metrics` buckets（需 `?hours=24`，S） | 组件现成，端点小改 |
| 任务队列：在途/最近失败 | `/tasks`（条件式 15s） | 已有 |
| 成本 + 7 日到期 + 最先到期 3 台（带日期） | `/costs/summary` + `/costs/nodes`（300s） | summary 已有；到期榜是新块（数据现成） |
| 最近发布状态（成功/失败/回滚） | `/config-releases`（有界，300s） | 数据现成，总览未展示 |
| 拓扑健康三段图 | 新 `/api/v1/topology/health`（M） | §2-5 |
| 订阅使用度芯片（"有没有人用这条线"） | 新计数（S，§2-3） | 缺 |

### 出手 —— "我这就去修"

全部是**链接，不是新数据**：单机 Web Shell（`shell.html?node_id=`，attention 动作已有）、批量运维终端、任务中心（带 URL 筛选参数直达，依赖 P1-4 深链契约）、发布中心、节点详情（带 failed_layer 锚点）。
可选加一件：从告警卡一键"复探本节点"（POST 已有，缺的是按钮）。

### 轮询预算汇总（驾驶舱稳态）

```
每 60s：  /nodes、/probes、/platform-context   （3 个 GET，数十 KB）
每 60s：  /healthz                              （shell 层已有，复用，勿加第二份）
条件 15s：/tasks（仅当存在 queued/running）
每 300s： /costs/summary、/costs/nodes、/config-releases、/metrics?hours=24
事件驱动：mutation 后刷 store（现状机制）；tokens/计数类不轮询
```

低配 VPS 核算：稳态 ≈ 7-10 个轻量 GET/分钟，全部内存读（platform-context 一次 stat、nodes/tasks GET 各带一次 O(n) reconcile）；最重的 `/operations` 完全不进轮询。对比现状 hydrate 首帧 21 连发，增量温和。

### 分期映射（对齐 docs/ui-redesign-prd.md）

- **P1 可做（零/低后端改动）**：attention 提首屏、分层红绿灯、scheduler 三芯片、到期榜、发布状态行、nodes 60s 轮询环、tasks 条件轮询。
- **P2 需后端小改**：`/metrics?hours=`（S）、`/events`（S-M）、`/alerts` 聚合（S-M）、订阅计数（S）、`/shell/sessions`（S）。
- **P2+ 结构性**：`/topology/health`（M）、探测小时桶（M）、证书到期（L）。

---

## 4. 对实施窗口的提醒

1. 总览轮询环跑在**已修的首帧门控**上（fade-up 不重放），但每拍 `renderCurrentContent()` 仍整页重建 DOM——60s 拍建议只做数据补丁（stat-rail 宽度、"下次巡检"倒数文本走 `el.textContent`，照 topbar chips 模式），或至少沿用任务中心已有的焦点/滚动恢复。
2. `/nodes` 与 `/tasks` 的 GET 带 reconcile 副作用（`nodes.js:50`、`tasks.js:22`），目前 O(n) 很便宜，但别在 15s 环上同时挂两者。
3. `getCollectionHealth`（`runtime-store.js:209-211`）只被 3 页消费——驾驶舱每块都要"读不到 ≠ 没有"的两态口径（`/metrics.failures` 已是好示范），接新块时顺手全站收口（F3 遗留）。
4. 新增派生端点（events/alerts/topology/sessions）必须进 `test/route-table.test.js` 冻结矩阵（`parallel-development.md` §1 门禁）。
