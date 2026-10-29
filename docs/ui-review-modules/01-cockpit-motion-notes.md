# 驾驶舱蓝图 · 轮询与补丁策略会审（动效/实时行为） — critic-motion

- 日期：2026-10-29。被审对象：`01-overview-cockpit-blueprint.md`（lead）+ `01-overview-ops-data.md`（product）。HEAD≈4060701+（含 7a15122 M1 批）。
- 实测：Edge headless + CDP @8125（6 节点演示数据），脚本 `scratch/motion-critic/cockpit-inspect.mjs`，数据 `scratch/motion-critic/cockpit-shot.json`。只诊断未改 src。
- ⚠️ 沿用方法警告：headless 默认 `prefers-reduced-motion: reduce`，测过渡必须 `Emulation.setEmulatedMedia` 强制 no-preference（前轮 01-overview-motion.md 已报）。

## 实测底料（本文所有判定的依据）

**端点体积（6 节点/500 探测/200 任务，encodedBodySize，本地往返 4–9ms）**：

| 端点 | 体积 | 备注 |
|---|---|---|
| /api/v1/nodes | **27.7KB** | 60s 环主料 |
| /api/v1/probes | **73.6KB** | 60s 环里最重；数据本身 1h 才变（AUTO_PROBE_INTERVAL=3600s） |
| /api/v1/platform-context | 3.1KB | 含 fs stat()，product 已定下限 30s |
| /api/v1/tasks | 26.7KB | 条件 15s 用 |
| /healthz | 92B | 已有 60s 通道 |
| /costs/summary | 715B | |
| /api/v1/operations | （不进环）| 现状 hydrate 每 22 连发里带着它——见 BM5 |

**现有定时器审计（130s 网络窗口）**：稳态只有 `/healthz` @60.3s、@120.3s 两拍（page-render-runtime.js:180-182），无其他后台轮询——蓝图新增的是第一支页面级轮询环，没有存量叠加。

**槽级补丁抖动实验**（对当前 `.overview-focus` 槽 innerHTML 原位重写）：
- CSS `:hover` **幸存**：重建后 `elementFromPoint(x,y).matches(':hover')` 仍为 true（hoverBefore=true → hoverAfterPatch=true）——Chromium 按指针位置重算 hover，视觉层闪变比预想小。
- 页面 `scrollY` **保持**：350 → 350（槽内高度不变时）。
- **键盘焦点丢失**：patch 前 focus 在动作 pill（activeElement=pill）→ patch 后 `activeElement=BODY`。
- **JS 绑定的 hover 面板不幸存**：F 表 `.cell-hover-card` 的展开由 `mouseenter` 监听驱动（hover-panels.js:91-112），重建的新节点无 mouseenter → 正在阅读中的 hover 面板整块消失，直到鼠标再动。
- **现状手动刷新按钮（#page-refresh）实测=灾难**：点击 → `renderPage()` → 入场动画重放（400ms 时 running 动画 = fadeUp×3 + fbFadeUp×4）+ **22 个并发 GET（含最重的 /operations）**；滚动位置这次未跳（500→500），但重放+风暴与驾驶舱"补丁不重建"直接冲突。

---

## 判定清单

### BM1 [判定=修改蓝图] 轮询分层：/probes 从 60s 降到 300s 档；失败退避与离线上色必须拆开
- **预算判定**：60s×3 的体积大头是 /probes 73.6KB（占该拍 70%），而探测数据 1 小时才变一次——60s 拉它是纯浪费。改为：`60s 环 = nodes(27.7KB)+platform-context(3.1KB)+healthz(92B)`；`300s 环 = probes+costs/summary+config-releases`；`条件 15s = tasks（仅 queued/running 存在时，且复用 hasInFlightTasks+stale 双闸，照 tasks-page-actions.js:298-310 现成模式）`。稳态 ≈ 31KB/min + 偶发 27KB/15s，全内存读，本地 RT 4–9ms：预算合格。
- **失败处理判定（蓝图缺，必须补）**：
  1. 每个 GET 挂 `AbortController` 超时 **8s**；三个 GET `Promise.allSettled` 互不牵连（partial success → partial patch，失败槽的签名不更新）。
  2. **指数退避**：连续失败时 60→120→240→**cap 300s**，每次延迟加 **±20% 抖动**；任一成功后连续 2 拍 OK 才回 60s。用递归 `setTimeout(tick, nextDelay())` 实现，不要用 setInterval+手动 clearInterval。
  3. **visibilitychange**：`document.hidden` 时 tick 直接 return（tasks 已有同款），`visible` 时立即补一拍。
  4. **single-flight**：模块级 `inflight` Promise，tick 撞上未完成的环 → join 同一 Promise，不发第二份。
- **红绿灯上色判定**：蓝图"轮询失败→strip ●在线变红"**否决**。两通道拆开：●在线/离线只由 /healthz 驱动，且需**连续 2 次失败**（或 1 败 +5s 快速复测确认）才翻红——现状 `syncServiceState` 一次 catch 即翻红（page-render-runtime.js:68-71），网络抖动会闪红，接驾驶舱时顺手修；数据 GET 失败不动 ●，改为「更新于 HH:MM:SS」变灰 + `title="数据已 N 分钟未更新"`——时间戳本身就是失败信号。

### BM2 [判定=批准+加四条护栏] 槽级签名 diff 足够；行级 keyed diff 不值得做
- **粒度判定**：A 队列 ≤6 行、B 流 ≤12 行，行级 keyed diff（含 FLIP 动画）维护成本 > 收益，**不做**。槽级「签名变才重写」+ 下列护栏即可达标：
  - **护栏1 · 焦点**：实测 innerHTML 重建杀焦点（activeElement→BODY）。patch 前检查 `slot.contains(document.activeElement)`：为真则推迟一拍，或给可聚焦元素带 `data-focus-id`，重建后 `querySelector([data-focus-id=…]).focus()` 回焦。
  - **护栏2 · A 队列不得在 tick 中重排**：签名变化→整槽重写→光标下的「终端/详情」动作被换成另一台机器（动作 pill 实测仅 72×26px，误点代价是开错终端）。规则：**tick 只更新在位行（红绿灯 class、时长文本、pill 文案），新入队项插入顶部，位次降级只发生在手动刷新/重进页**。B 事件流 append-only（顶部 prepend + 尾部截断 12），天然无重排。
  - **护栏3 · hover 面板**：F 预览表的 `.cell-hover-card` **不进 60s 环**（台账非实时；蓝图 F"保留现修复版"落实为不 patch）；若未来进环，`slot.querySelector('.cell-hover-host-active')` 存在时跳过该槽一拍——正在阅读的 hover 详情被吞是驾驶舱里最恶劣的抖动。
  - **护栏4 · 事件重绑**：每次槽重写后对槽执行 `setupHoverPanels(slot)`（绑定标记是 per-node 的 `dataset.hoverPanelBound`，新节点天然未绑，hover-panels.js:92）；补丁函数按槽作用域跑，不要全站 setup。
- **正向实测**：`:hover` 与页面滚动在等体积重建下保持 ✓——蓝图"保留滚动位置"在槽级方案下自动成立，前提是绝不回到 `renderCurrentContent()` 整页换（现状手动刷新就是它，见 BM5）。
- **签名口径**：签名只含渲染字段（不含 `updated_at` 这类每拍必变字段），否则 60s 拍全槽重写，护栏全部白搭。nodes 里 `traffic_used_gb` 手工字段、probes 计数变化都会触发 A 槽重写——接受（低频）。

### BM3 [判定=否决 count-up，采纳"直切+变化闪"] 数字与状态过渡语义
- **计数判定**：不做 count-up。驾驶舱 60s（在途时 15s）节拍下，数字滚动是营销页语言，掩盖"何时变的、变了多少"；直切 `textContent` + 变化高亮才是运维语义。
- **变化高亮规格**：值变的 cell 加 class `fb-changed`，`animation: fbChangedFlash 600ms var(--ease-out)`（背景 `var(--accent-soft)`→transparent，纯 color 通道，**不用 transform**——数字宽度变化会推挤布局）；`animationend` 移除 class 以便下次可重触发。同一拍多 cell 变化 = 同时闪（不加交错，信息=这拍变了）。
- **红绿灯语义**：颜色切换 `transition: background 150ms var(--ease-apple), border-color 150ms var(--ease-apple)`，**禁止 --ease-spring**——状态色没有物理回弹语义，overshoot 的中间色=误报观感（橙红之间过冲一次会被读成"又坏了一次"）。变色瞬间给该灯一次性 `scale(1→1.3→1)` 300ms one-shot（变化可捕获），绝不常驻。
- **reduced-motion**：闪与 scale 被 base.css kill switch 全灭 ✓；150ms 颜色 transition 也被杀（0.01ms）——颜色瞬时切换可接受，语义不依赖时长。
- 关联 lead 挂账"探测成功→绿"：绿红变化全部搭 60s nodes 拍的同一补丁 tick，**不需要新端点新动画通道**；成功反馈若要更强感知，复用 fb-toast（一处），别造 toast 雨。

### BM4 [判定=否决"2s 常呼吸"，采纳"tick 心跳 ping"] 脉冲点规格与成本
- 蓝图「CSS 循环 2s scale」否决：每分钟 30 个循环的永久动画零信息量（和数据变不变无关），是注意力税；用户十分钟内就会把它当墙纸。
- **规格（心跳一次性 ping）**：每个成功 tick 触发一次——8px 静态点 + `::after` 环：`@keyframes cockpitPing { 0% { transform: scale(1); opacity: .9 } 60% { transform: scale(1.8); opacity: .35 } 100% { transform: scale(1); opacity: 0 } }`，700ms `var(--ease-out)`，只动 transform/opacity（合成层）。重触发方式：移除 class→强制 reflow→加回，或 `el.animate()`。tick 间隔内完全静止；失败时点变红静止、「更新于」变灰（BM1）。
- 若视觉坚持"要有呼吸"：周期 ≥4s、只 opacity 0.65→1（不带 scale）、`document.hidden` 时移除动画 class（visibilitychange 写入，与轮询暂停同一处）——成本上常开合成动画单元素 <0.5ms/帧不卡，但笔记本常亮费电且抢读表注意力，cockpit 的"活着"由 ping+时间戳表达已足够。
- **reduced-motion**：kill switch 下 ping 自动熄火；心跳信息退化到「更新于 HH:MM:SS」（已有通道），可接受。

### BM5 [判定=否决现状手动行为] 手动刷新 × 自动环防抖
- **现状实测反例**：#page-refresh → `renderPage()`：入场重放（fadeUp×3+fbFadeUp×4 running）+ 22 GET 风暴含 /operations（page-render-runtime.js:160-177）。驾驶舱 phase 1 必须把手动按钮从 `renderPage()` 换成**立即执行同一个 tick**（BM1 的 single-flight）；"真·整页重载"收进右键/Shift 或不提供。
- **防抖规格**：
  1. 手动点击 = `tick()`：有 inflight → join（不叠加请求）；无 inflight → 立刻发。
  2. **时钟复位**：手动/自动任一 tick 完成后 `nextAt = now + delay`（递归 setTimeout），避免手动后 1s 又撞自动拍；在途 tasks 的 15s 环独立计时，不与 60s 环共拍（错峰：tasks tick 挂在 nodes tick 之后的相对延迟上，避免两环同瞬并发 platform-context 与 tasks 挤同一 RTT）。
  3. 按钮忙态：`disabled + aria-busy="true"` + 复用 `fbShimmer`（feedback.css:100-116，骨架通道现成）；成功 → strip ping + 时间戳更新 + 若签名全没变可加「已是最新」微 toast（--t-fast，可省略）；失败 → fb-toast danger（spring in / ease-in out，与 shell 一致）+ 「更新于」变灰。
  4. 手动与自动共享同一 backoff 状态（手动失败也推 nextDelay）。

### BM6 [判定=可测化] 蓝图验收口径"轮询后 DOM 节点数不增长"的执行法
- 断言脚本：轮询 3 拍后 `document.querySelectorAll('*').length` 与首帧差值必须 =0（槽重写等行数时自动成立；B 流 prepend 必须同拍尾部截断）。
- 定时器泄漏：single-flight + 递归 setTimeout 天然无叠定时器；禁止 `setInterval` 再建（现状 healthz 的 `serviceStateTimer` 有单次 guard 可保留，但驾驶舱环不要模仿）。
- hover 面板的 CSS 自定义属性挂在 card 行内（hover-panels.js:83-87），随节点死 ✓ 无全局累加。
- CDP 取证法：Network 窗口 + `getAnimations().length` 稳态应为 0（除瞬时 ping），`activeElement.tagName==='BODY'`（用户无操作时）——三项可做 CI 冒烟。

### BM7 [判定=批准] 首帧零新增请求 + 复用 healthz 通道 + tasks 条件式，三处照抄现成模式
- 首帧 21 连发已在（实测首帧 28 请求含静态），strip/A–E 全取 store 零新请求 ✓。
- healthz 60s 现通道 ✓（勿加第二份，实测稳态仅此一支，间隔 60.0s 无漂移）。
- tasks 条件轮询三闸（timer 存在闸/hidden 闸/inflight 闸）在 tasks-page-actions.js:298-310 已是模范，驾驶舱直接移植到 overview 的 `_cockpit` 状态域（仿 `appState.taskCenter._pollTimer` 命名）。

## 与二轮修复批（7a15122）的接缝提醒
- 「更新于」已上顶栏（M1）——驾驶舱 strip 的时间戳**就是**这个通道，别再造第二个时间戳（与 IA I5 重复口径警告同源）。
- 首帧门控（gate 0→1）在 `renderPage()` 路径有效；**BM5 换掉手动刷新走 renderPage 之后，gate 不会被重置**，入场动画只在真正进页时播——驾驶舱补丁环完全不触碰 `data-rendered`。

## 验证限制
- 体积是 6 节点演示数据；/probes 73.6KB 随巡检记录涨到 500 上限封顶（product 表格），不会无限膨胀，但 nodes 若上 6-8 台以上线性涨——300s 档的 /probes 建议届时加 `?limit=` 投影（product 挂账同向）。
- hover/焦点/滚动实验是在现状页面上注入等价重写，非真实轮询环回放；真实环上线后应由 lead 用同一脚本（改 3 处）复跑一遍冒烟。
- 未实测弱网/断连路径（失败退避为设计判定，无本地故障注入）。
