import { PROBE_LAYERS, probeLayerStateLabel } from "../shared/probe-formatters.js";
import { splitMappableCountryStats } from "../shared/route-helpers.js";
import {
  TASK_TYPE_LABELS,
  resolveTaskTimestamp,
  taskStatusClassName,
  taskStatusText,
  taskTypeLabel,
} from "../shared/task-helpers.js";

/*
 * 总览 = 运维驾驶舱（2026-10 会审二轮）。信息层级按「30 秒扫一眼」验收：
 *   strip 状态带（舰队分布+计数+心跳） → A 火情队列 → B 任务活动 → C/D/E 控制面 kv → F 台账预览。
 * 口径纪律（BI1/BI4）：strip 计数与分段条同源 computeFleetCounts；A 队列口径不同（含到期/健康），
 * 标题自带「火情 N」帽子并自解释。
 * 补丁纪律（BM2）：本模块只提供「槽渲染」，重绘由 overview-cockpit-engine 做槽级 diff；
 * A/B 行序会话内冻结（新条目置顶、位次降级只发生在整页重进），防光标下误点。
 */
export function createOverviewPageRenderer({
  daysUntil,
  escapeHtml,
  formatPlatformSshBootstrapState,
  formatRelativeTime,
  getCostSummary,
  getCountryStats,
  getEffectiveTokenStatus,
  getNodeDisplayName,
  getPlatformBaseUrl,
  getPlatformSshKeyState,
  getProbeSchedulerState,
  getTasks,
  getTokens,
  maskTokenValue,
  nodeDetailHref,
  nodeShellHref,
  nodeTable,
  platformSshStatusLabel,
  renderCountryDistribution,
  statusText,
  windowRef = window,
}) {
  const overviewClockFormatter = new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const eventClockFormatter = new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  // 会话内行序冻结：整页重进（renderOverview）时清空重排。
  let cockpitFreeze = null;
  let cockpitEventsHealthy = true;

  function parseOverviewTime(value) {
    const timestamp = Date.parse(value ?? "");
    return Number.isFinite(timestamp) ? new Date(timestamp) : null;
  }

  function formatOverviewClock(value, fallback = "未安排") {
    const date = parseOverviewTime(value);
    return date ? overviewClockFormatter.format(date) : fallback;
  }

  function getOverviewNodeTimestamp(node) {
    const value = node.last_seen_at || node.registered_at;
    const date = value ? new Date(value) : null;
    return date && !Number.isNaN(date.getTime()) ? date.getTime() : 0;
  }

  function normalizedStatus(node) {
    return String(node?.status || "new").toLowerCase();
  }

  // BI1 条件1：strip 分段条与四计数必须同源一次派生。
  function computeFleetCounts(nodes) {
    const counts = { total: 0, active: 0, new: 0, degraded: 0, failed: 0, risk: 0 };
    nodes.forEach((node) => {
      counts.total += 1;
      const status = normalizedStatus(node);
      if (status === "active") counts.active += 1;
      else if (status === "new") counts.new += 1;
      else if (status === "degraded") counts.degraded += 1;
      else if (status === "failed") counts.failed += 1;
      if (status === "degraded" || status === "failed") counts.risk += 1;
    });
    return counts;
  }

  // BI1 条件2：分段格序确定（degraded→failed→active→new，同级按名称），
  // 新节点插入不得让旧格集体位移。
  const FLEET_SEGMENT_ORDER = { degraded: 0, failed: 1, active: 2, new: 3 };

  function fleetOrderedNodes(nodes) {
    return [...nodes].sort((left, right) => {
      const la = FLEET_SEGMENT_ORDER[normalizedStatus(left)] ?? 4;
      const lb = FLEET_SEGMENT_ORDER[normalizedStatus(right)] ?? 4;
      if (la !== lb) return la - lb;
      return String(getNodeDisplayName(left)).localeCompare(String(getNodeDisplayName(right)));
    });
  }

  function renderFleetBar(nodes, counts) {
    const pct = (value) => (counts.total > 0 ? (value / counts.total) * 100 : 0);
    const proportional = `<div class="fleet-proportional${nodes.length > 12 ? " is-on" : ""}" role="img" aria-label="舰队状态占比：可用 ${counts.active}、降级 ${counts.degraded}、失败 ${counts.failed}、待初始化 ${counts.new}"><span class="is-active" style="width:${pct(counts.active).toFixed(1)}%"></span><span class="is-degraded" style="width:${pct(counts.degraded).toFixed(1)}%"></span><span class="is-failed" style="width:${pct(counts.failed).toFixed(1)}%"></span><span class="is-new" style="width:${pct(counts.new).toFixed(1)}%"></span></div>`;
    if (nodes.length > 12) {
      return proportional;
    }
    const segs = fleetOrderedNodes(nodes)
      .map((node) => {
        const status = normalizedStatus(node);
        const name = getNodeDisplayName(node);
        const label = `${name} · ${statusText(status)}`;
        return `<button type="button" class="fleet-seg is-${status}" data-scroll-node="${escapeHtml(node.id)}" title="${escapeHtml(label)}" aria-label="${escapeHtml(`${label}，滚动到火情队列`)}"></button>`;
      })
      .join("");
    // 双份渲染：分段条（宽屏）+ 比例条（≤720 由 CSS 接管，BV11）；display:none 侧不进 a11y 树。
    return `<div class="fleet-bar" role="group" aria-label="舰队状态分段条：共 ${counts.total} 台">${segs}</div>${proportional}`;
  }

  function countItem(value, total, cls = "", big = false) {
    const zero = Number(value) === 0;
    return `<span class="${cls}${zero ? " fc-zero" : ""}"><b class="${big && !zero ? "is-big" : ""}">${value}</b>${total != null ? `<span class="fc-den">/${total}</span>` : ""}</span>`;
  }

  function renderFleetArea(nodes) {
    const counts = computeFleetCounts(nodes);
    return `
      ${renderFleetBar(nodes, counts)}
      <div class="fleet-counts">
        <span class="fc-total">节点 <b>${counts.total}</b></span>
        <span class="fc-active">可用 <b>${counts.active}</b></span>
        <span class="fc-warn-wrap">降级 ${countItem(counts.degraded, counts.total, "fc-warn")}</span>
        <span class="fc-fail-wrap">失败 ${countItem(counts.failed, null, "fc-fail", true)}</span>
      </div>
    `;
  }

  function probeHeartParts() {
    const scheduler =
      typeof getProbeSchedulerState === "function" ? getProbeSchedulerState() || {} : {};
    const enabled = Boolean(scheduler.enabled);
    const running = Boolean(scheduler.running);
    const stateLabel = !enabled ? "已关闭" : running ? "运行中" : "待机";
    const nextLabel = !enabled
      ? "—"
      : running
        ? "本轮进行中"
        : scheduler.next_run_at
          ? formatOverviewClock(scheduler.next_run_at)
          : "等待调度";
    return { stateLabel, nextLabel };
  }

  function activeTaskCount() {
    const tasks = Array.isArray(getTasks?.()) ? getTasks() : [];
    return tasks.filter((task) =>
      ["new", "queued", "running"].includes(String(task.status || "new").toLowerCase()),
    ).length;
  }

  function renderProbeHeart() {
    const probe = probeHeartParts();
    return `巡检 <b>${probe.stateLabel}</b>${probe.stateLabel === "已关闭" ? "" : ` · <span class="probe-next-label">下轮</span> <b>${probe.nextLabel}</b>`}`;
  }

  function renderTasksHeart() {
    const active = activeTaskCount();
    return `任务 <b>${active}</b> 在途 <span class="tiny">（本机所见）</span>`;
  }

  function renderCockpitStrip(nodes) {
    return `
      <div class="cockpit-fleet" id="cockpit-fleet-slot">${renderFleetArea(nodes)}</div>
      <div class="cockpit-hearts">
        <span class="heart heart-service"><i class="heart-dot" id="cockpit-ping" aria-hidden="true"></i><span class="heart-label">控制面</span> <span id="service-state">在线</span></span>
        <span class="heart heart-probe" id="hh-probe-slot">${renderProbeHeart()}</span>
        <span class="heart heart-tasks" id="hh-tasks-slot">${renderTasksHeart()}</span>
        <span class="heart heart-stamp">更新于 <span id="data-updated-at">—</span></span>
      </div>
    `;
  }

  function buildOverviewAttentionItems(nodes) {
    const items = new Map();
    const upsert = (node, priority, tone, label, note) => {
      const current = items.get(node.id) || {
        node,
        priority,
        note,
        tags: [],
      };
      const previousPriority = current.priority;

      current.priority = Math.max(current.priority, priority);
      if (!current.note || priority >= previousPriority) {
        current.note = note;
      }
      if (!current.tags.some((item) => item.label === label)) {
        current.tags.push({ tone, label });
      }

      items.set(node.id, current);
    };

    nodes.forEach((node) => {
      const status = String(node.status || "new").toLowerCase();
      const expiryDays = daysUntil(node.commercial?.expires_at);
      const healthScore = Number(node.health_score);

      if (status === "failed") {
        upsert(node, 100, "red", "初始化失败", "初始化或接管流程失败，建议先打开 Web Shell 排查。");
      } else if (status === "degraded") {
        upsert(node, 90, "red", "降级", "最近探测或链路表现异常，建议先检查节点连通性。");
      } else if (status === "new") {
        upsert(node, 70, "blue", "待初始化", "节点已经登记，但基础模板和初始化任务还没收口。");
      }

      if (expiryDays != null && expiryDays < 0) {
        upsert(node, 95, "red", "已过期", "资产记录显示已经过期，建议尽快续费或下线。");
      } else if (expiryDays != null && expiryDays <= 7) {
        upsert(node, 82, "yellow", `${expiryDays} 天到期`, "进入近 7 天续费窗口，建议提前确认是否保留。");
      }

      if (Number.isFinite(healthScore) && healthScore < 60) {
        upsert(
          node,
          80,
          healthScore < 40 ? "red" : "yellow",
          `健康 ${Math.round(healthScore)}`,
          "健康分偏低，适合优先复探并确认代理可用性。",
        );
      }
    });

    return [...items.values()]
      .sort(
        (left, right) =>
          right.priority - left.priority ||
          getOverviewNodeTimestamp(right.node) - getOverviewNodeTimestamp(left.node),
      )
      .slice(0, 6);
  }

  const LAMP_CLASS_BY_STATE = {
    ready: "lamp-ok",
    unreachable: "lamp-fail",
    not_applicable: "lamp-na",
  };

  // BI5：observed_at 是「上次取证」不是「红起点」（carry-over 会前推），措辞诚实。
  function renderLamps(node) {
    const status = node?.layer_status;
    return PROBE_LAYERS.map((layer) => {
      const state = String(status?.[layer.key]?.state || "unknown").toLowerCase();
      const stateLabel = probeLayerStateLabel(state);
      const cls = LAMP_CLASS_BY_STATE[state] || "lamp-unknown";
      return `<i class="lamp ${cls}" role="img" title="${escapeHtml(`${layer.label}：${stateLabel}`)}" aria-label="${escapeHtml(`${layer.label}：${stateLabel}`)}"></i>`;
    }).join("");
  }

  function renderAck(node) {
    const observed = node?.layer_status?.observed_at;
    if (!observed) {
      return `<span class="alert-ack">上次确认 —</span>`;
    }
    return `<span class="alert-ack" title="上次取证 ${escapeHtml(formatOverviewClock(observed))}">${escapeHtml(`上次确认 ${formatRelativeTime(observed)}`)}</span>`;
  }

  function sshAlertRow() {
    const sshKey = getPlatformSshKeyState();
    if (sshKey.status === "ready") {
      return "";
    }
    return `
      <div class="cockpit-alert-row is-system" data-alert-system="ssh">
        <span class="alert-name">平台</span>
        <span class="alert-pills"><span class="overview-issue-pill yellow">SSH 密钥未生成</span></span>
        <span class="alert-ack">接管未收口</span>
        <span class="table-actions">
          <a class="table-action-pill" href="/tokens.html">去注册令牌</a>
        </span>
      </div>
    `;
  }

  // BM2 护栏2：tick 内不得重排既有行——新入队置顶，位次降级只在整页重进时发生。
  function freezeRowOrder(items) {
    if (!cockpitFreeze) {
      cockpitFreeze = { alerts: items.map((item) => item.node.id) };
      return items;
    }
    const position = new Map(cockpitFreeze.alerts.map((id, index) => [id, index]));
    const sorted = [...items].sort((left, right) => {
      const la = position.has(left.node.id) ? position.get(left.node.id) : -1;
      const lb = position.has(right.node.id) ? position.get(right.node.id) : -1;
      if (la === -1 && lb === -1) return 0;
      if (la === -1) return -1;
      if (lb === -1) return 1;
      return la - lb;
    });
    cockpitFreeze.alerts = sorted.map((item) => item.node.id);
    return sorted;
  }

  function renderAlertRows(nodes) {
    const attentionItems = freezeRowOrder(buildOverviewAttentionItems(nodes));
    const body = attentionItems.length
      ? attentionItems
          .map((item) => {
            const node = item.node;
            return `
              <div class="cockpit-alert-row" data-alert-node="${escapeHtml(node.id)}">
                <a class="alert-name" href="${nodeDetailHref(node.id)}">${escapeHtml(getNodeDisplayName(node))}</a>
                <span class="alert-lamps">${renderLamps(node)}</span>
                <span class="alert-pills">
                  ${item.tags
                    .slice(0, 2)
                    .map(
                      (tag) =>
                        `<span class="overview-issue-pill ${tag.tone}">${escapeHtml(tag.label)}</span>`,
                    )
                    .join("")}
                </span>
                ${renderAck(node)}
                <span class="table-actions">
                  <a class="table-action-primary" href="${nodeShellHref(node.id)}">Web Shell</a>
                  <a class="table-action-inline" href="${nodeDetailHref(node.id)}">详情</a>
                </span>
              </div>
            `;
          })
          .join("")
      : "";
    const system = sshAlertRow();
    if (body) {
      return `<div class="cockpit-alert-list">${system}${body}</div>`;
    }
    if (system) {
      return `<div class="cockpit-alert-list">${system}</div>`;
    }
    return '<div class="empty">当前没有火情——状态异常、到期预警、健康分低的节点会自动顶到这里。</div>';
  }

  const PROBE_BATCH_WINDOW_MS = 15 * 60 * 1000;

  // BI7：巡检一轮（连续同窗口的 probe_node）折叠为一行，失败成员单独成行。
  function groupTaskRows(tasks) {
    const rows = [];
    let index = 0;
    while (index < tasks.length) {
      const task = tasks[index];
      const type = String(task.type || "").toLowerCase();
      if (type === "probe_node") {
        const anchor = resolveTaskTimestamp(task);
        const anchorTime = anchor ? Date.parse(anchor) : Number.NaN;
        if (Number.isFinite(anchorTime)) {
          const batch = [];
          let walker = index;
          while (walker < tasks.length && String(tasks[walker].type || "").toLowerCase() === "probe_node") {
            const stamp = resolveTaskTimestamp(tasks[walker]);
            const stampTime = stamp ? Date.parse(stamp) : Number.NaN;
            if (!Number.isFinite(stampTime) || Math.abs(stampTime - anchorTime) > PROBE_BATCH_WINDOW_MS) {
              break;
            }
            batch.push(tasks[walker]);
            walker += 1;
          }
          if (batch.length >= 2) {
            const failed = batch.filter((item) => String(item.status).toLowerCase() === "failed");
            const succeeded = batch.filter((item) => String(item.status).toLowerCase() === "success").length;
            const inflight = batch.length - failed.length - succeeded;
            failed.forEach((item) => rows.push({ kind: "task", task: item }));
            const summary = [`${succeeded} 通`];
            if (failed.length) summary.push(`${failed.length} 不通`);
            if (inflight) summary.push(`${inflight} 进行中`);
            rows.push({
              kind: "batch",
              task: batch[0],
              summary: `巡检一轮 · ${batch.length} 台 · ${summary.join(" ")}`,
            });
            index = walker;
            continue;
          }
        }
      }
      rows.push({ kind: "task", task });
      index += 1;
    }
    return rows;
  }

  function renderEventRow(row) {
    const task = row.task;
    const time = resolveTaskTimestamp(task);
    const timeMark = time ? Date.parse(time) : Number.NaN;
    const timeLabel = Number.isFinite(timeMark) ? eventClockFormatter.format(new Date(timeMark)) : "--:--:--";
    if (row.kind === "batch") {
      return `
        <div class="cockpit-event-row is-batch">
          <span class="ev-time">${escapeHtml(timeLabel)}</span>
          <span class="ev-type">${escapeHtml(row.summary)}</span>
        </div>
      `;
    }
    const typeRaw = String(task.type || "").toLowerCase();
    const known = typeRaw !== "" && Object.prototype.hasOwnProperty.call(TASK_TYPE_LABELS, typeRaw);
    const failed = String(task.status || "").toLowerCase() === "failed";
    return `
      <div class="cockpit-event-row${failed ? " is-failed" : ""}">
        <span class="ev-time">${escapeHtml(timeLabel)}</span>
        <span class="ev-type${known ? "" : " tone-muted"}">${escapeHtml(taskTypeLabel(task))}</span>
        <span class="ev-node">${escapeHtml(task.node_id || "")}</span>
        <span class="${taskStatusClassName(task.status)}">${escapeHtml(taskStatusText(task.status))}</span>
      </div>
    `;
  }

  function renderEventsBody() {
    const tasks = Array.isArray(getTasks?.()) ? getTasks() : [];
    if (!tasks.length) {
      return `<div class="cockpit-event-list"><div class="empty">${cockpitEventsHealthy ? "暂无任务活动。" : "任务记录读取失败，稍后自动重试。"}</div></div>`;
    }
    const rows = groupTaskRows(tasks).slice(0, 12);
    return `<div class="cockpit-event-list">${rows.map((row) => renderEventRow(row)).join("")}</div>`;
  }

  function renderControlBody() {
    const sshKey = getPlatformSshKeyState();
    const tokens = Array.isArray(getTokens?.()) ? getTokens() : [];
    const activeTokens = tokens.filter((token) => getEffectiveTokenStatus(token) === "active");
    const primaryToken = activeTokens[0] || null;
    const baseUrl = typeof getPlatformBaseUrl === "function" ? getPlatformBaseUrl() : "";
    return `
      <div class="kv-row">
        <span class="kv-label">SSH 密钥</span>
        <span class="kv-value">${escapeHtml(platformSshStatusLabel(sshKey))} · ${escapeHtml(formatPlatformSshBootstrapState(sshKey))}<a class="table-action-inline" href="/settings.html">去设置</a></span>
      </div>
      <div class="kv-row">
        <span class="kv-label">注册令牌（主）</span>
        <span class="kv-value">${activeTokens.length} 条${primaryToken ? ` · ${escapeHtml(maskTokenValue(primaryToken.token))}` : ""}<a class="table-action-inline" href="/tokens.html">去注册令牌</a></span>
      </div>
      <div class="kv-row">
        <span class="kv-label">纳管地址</span>
        <span class="kv-value" title="${escapeHtml(baseUrl)}">${escapeHtml(baseUrl || "未配置")}</span>
      </div>
    `;
  }

  function costRows() {
    const costSummary = typeof getCostSummary === "function" ? getCostSummary() || {} : {};
    const costMissingNodes = Number(costSummary.cost_missing_node_count || 0);
    const moneyTotals = (rows) =>
      (Array.isArray(rows) ? rows : [])
        .map((item) => `${item.currency} ${Number(item.amount).toFixed(2)}`)
        .join(" / ");
    const monthlyCost = moneyTotals(costSummary.totals_by_currency) || "待补";
    const idleCost = moneyTotals(costSummary.idle_totals_by_currency) || "待补";
    // 「没算出来」≠「算出来是零」（修复批口径，保留）。
    const expiringCostText = moneyTotals(costSummary.expiring_7d_totals_by_currency);
    const expiringCost = expiringCostText
      ? expiringCostText
      : costMissingNodes > 0
        ? "待补"
        : "0";
    const row = (label, value, muted) =>
      `<div class="kv-row"><span class="kv-label">${label}</span><span class="kv-value${muted ? " is-muted" : ""}">${escapeHtml(value)}</span></div>`;
    return [
      row("月总成本", monthlyCost, monthlyCost === "待补"),
      row("闲置成本", idleCost, idleCost === "待补"),
      row("7 天内到期", expiringCost, expiringCost === "待补" || expiringCost === "0"),
      row("成本缺失节点", String(costMissingNodes), costMissingNodes === 0),
    ].join("");
  }

  function geoBody(nodes, countryStats, unmappedCountryCount) {
    const relayCountries = countryStats.filter((item) => item.relay > 0).length;
    return `
      <div class="cockpit-geo-head">
        <span>${countryStats.length} 个国家${unmappedCountryCount > 0 ? ` · 未识别 ${unmappedCountryCount} 个` : ""} · 中转落地国家 ${relayCountries}</span>
      </div>
      <div class="overview-country-list">${renderCountryDistribution(nodes, { compact: true, limit: 5 })}</div>
    `;
  }

  function kvDetailsOpen() {
    try {
      return windowRef.matchMedia("(min-width: 721px)").matches ? " open" : "";
    } catch {
      return " open";
    }
  }

  function renderOverview(nodes) {
    cockpitFreeze = null;
    const sortedNodes = [...nodes].sort(
      (left, right) => getOverviewNodeTimestamp(right) - getOverviewNodeTimestamp(left),
    );
    const { mapped: countryStats, unmappedCount: unmappedCountryCount } = splitMappableCountryStats(
      getCountryStats(nodes),
    );
    const attentionCount = buildOverviewAttentionItems(nodes).length;
    const recentPreview = sortedNodes.slice(0, 6);
    const previewTable =
      recentPreview.length > 0
        ? nodeTable(recentPreview, { variant: "preview", showPlacement: false })
        : '<div class="empty">当前还没有节点，先执行纳管命令把第一台机器接入平台。</div>';
    const desktop = kvDetailsOpen();

    return `
      <section class="cockpit-strip fade-up" aria-label="全局状态带">
        ${renderCockpitStrip(nodes)}
      </section>
      <section class="overview-focus fade-up">
        <div class="overview-main-stack">
          <article class="panel cockpit-alerts">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>火情队列${attentionCount > 0 ? ` · ${attentionCount}` : ""}</h3>
                  <p>含到期与健康预警；台账状态列可能仍显示可用。</p>
                </div>
              </div>
              <div id="cockpit-alerts-body">${renderAlertRows(nodes)}</div>
            </div>
          </article>
          <article class="panel cockpit-events">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>任务活动</h3>
                  <p>最近 12 条；巡检一轮折叠成一行。</p>
                </div>
                <a class="table-action-pill" href="/tasks.html">去任务中心</a>
              </div>
              <div id="cockpit-events-body">${renderEventsBody()}</div>
            </div>
          </article>
        </div>
        <aside class="aside-stack overview-side-stack">
          <article class="panel cockpit-kv">
            <div class="panel-body">
              <div class="panel-title"><div><h3>控制面</h3></div></div>
              <div id="cockpit-control-body">${renderControlBody()}</div>
            </div>
          </article>
          <details class="panel cockpit-kv cockpit-cost"${desktop}>
            <summary>
              <div class="panel-body">
                <div class="panel-title"><div><h3>成本驾驶舱</h3></div></div>
              </div>
            </summary>
            <div class="panel-body cockpit-kv-body">
              <div id="cockpit-cost-body">${costRows()}</div>
            </div>
          </details>
          <details class="panel cockpit-kv cockpit-geo"${desktop}>
            <summary>
              <div class="panel-body">
                <div class="panel-title"><div><h3>国家覆盖</h3></div></div>
              </div>
            </summary>
            <div class="panel-body cockpit-kv-body">
              <div id="cockpit-geo-body">${geoBody(nodes, countryStats, unmappedCountryCount)}</div>
            </div>
          </details>
        </aside>
      </section>
      <section class="panel fade-up overview-table-stage">
        <div class="panel-body">
          <div class="panel-title">
            <div>
              <h3>节点预览</h3>
              <p>最近节点的紧凑预览；完整清单与筛选在节点清单页。</p>
            </div>
            <div class="overview-panel-actions">
              <div class="provider-pill">最近 ${recentPreview.length} 台</div>
              <a class="table-action-pill" href="/nodes.html">去节点清单</a>
            </div>
          </div>
          ${previewTable}
        </div>
      </section>
    `;
  }

  // 引擎补丁用：每个槽独立渲染 + 稳定 id。patcher 比较 html 字符串（槽级 diff）。
  function renderCockpitSlots() {
    const nodes = currentNodes();
    return [
      { id: "cockpit-fleet-slot", html: renderFleetArea(nodes) },
      { id: "hh-probe-slot", html: renderProbeHeart() },
      { id: "hh-tasks-slot", html: renderTasksHeart() },
      { id: "cockpit-alerts-body", html: renderAlertRows(nodes) },
      { id: "cockpit-events-body", html: renderEventsBody() },
      { id: "cockpit-control-body", html: renderControlBody() },
      { id: "cockpit-cost-body", html: costRows() },
    ];
  }

  // renderCockpitSlots 的 nodes 来源：app.js 注入的 getNodes（与整页渲染同源）。
  let nodesProvider = () => [];
  function setNodesProvider(provider) {
    nodesProvider = provider;
  }
  function currentNodes() {
    return Array.isArray(nodesProvider()) ? nodesProvider() : [];
  }

  function setCockpitEventsHealth(ok) {
    cockpitEventsHealthy = Boolean(ok);
  }

  function resetCockpitFreeze() {
    cockpitFreeze = null;
  }

  return {
    computeFleetCounts,
    getOverviewNodeTimestamp,
    buildOverviewAttentionItems,
    renderOverview,
    renderCockpitSlots,
    setNodesProvider,
    setCockpitEventsHealth,
    resetCockpitFreeze,
  };
}
