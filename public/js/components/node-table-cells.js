import { formatLocationDisplay } from "../shared/location-suggestions.js";
import { formatNodeLayerAlert, formatNodeLayerStatus } from "../shared/probe-formatters.js";
import {
  formatCostStatus,
  formatCurrencyTotals,
} from "../shared/cost-formatters.js";

export function createNodeTableCellsModule(dependencies = {}) {
  const {
    daysUntil,
    escapeHtml,
    formatAccessMode,
    formatDate,
    formatExpiryCountdown,
    formatProbeCapability,
    formatProbeLatencyBreakdown,
    formatProbeLongSummary,
    formatProbeStageCompact,
    formatProbeSummary,
    formatNodeStatusProbeSummary,
    formatProbeType,
    formatRelativeTime,
    formatRenewal,
    formatRouteSummary,
    formatTraffic,
    getAccessMode,
    getExpiryTone,
    getLatestProbeForNode,
    getNodeCountry,
    getNodeCostSnapshot,
    getNodeDisplayName,
    getProbeSchedulerState,
    getRouteNodes,
    nodeDetailHref,
    nodeShellHref,
    renderNodeConfigurationCell,
    renderPublicIpCell,
    statusClassName,
    statusText,
  } = dependencies;

  function renderNodeStatusCell(node) {
    const latestProbe = getLatestProbeForNode(node);
    const scheduler = typeof getProbeSchedulerState === "function" ? getProbeSchedulerState() : null;
    const layerAlert = formatNodeLayerAlert(node);
    const baseSubline =
      latestProbe && typeof formatNodeStatusProbeSummary === "function"
        ? formatNodeStatusProbeSummary(latestProbe)
        : latestProbe
          ? formatProbeSummary(latestProbe)
          : "待首检";
    const latencyBreakdown =
      typeof formatProbeLatencyBreakdown === "function" ? formatProbeLatencyBreakdown(latestProbe) : "";
    const timeLabel = latestProbe?.observed_at
      ? formatRelativeTime(latestProbe.observed_at)
      : node.last_probe_at
        ? formatRelativeTime(node.last_probe_at)
        : "尚未探测";
    const nodeStatus = String(node?.status || "new").toLowerCase();
    const schedulerEnabled = Boolean(scheduler?.enabled);
    const nextProbeAt =
      schedulerEnabled &&
      ["active", "degraded", "failed"].includes(nodeStatus) &&
      node.last_probe_at &&
      Number.isFinite(Number(scheduler?.interval_ms))
        ? new Date(Date.parse(node.last_probe_at) + Number(scheduler.interval_ms)).toISOString()
        : null;

    return `
      <div class="cell-hover-card status-cell-card">
        <div class="status-cell-compact">
          <span class="${statusClassName(node.status)}">${statusText(node.status)}</span>
          ${layerAlert ? `<span class="status-layer-alert">${escapeHtml(layerAlert)}</span>` : ""}
          <span class="status-subline">${escapeHtml(baseSubline)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title-row">
            <div class="cell-hover-title">最近探测</div>
            <span class="${statusClassName(node.status)}">${statusText(node.status)}</span>
          </div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>探测类型</span>
              <strong>${escapeHtml(latestProbe ? formatProbeType(latestProbe) : "暂无记录")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>巡检状态</span>
              <strong>${escapeHtml(formatProbeCapability(latestProbe))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>分层取证</span>
              <strong>${escapeHtml(formatNodeLayerStatus(node) || "暂无分层记录")}</strong>
            </div>
            <div class="cell-hover-row">
              <span>阶段摘要</span>
              <strong>${escapeHtml(formatProbeStageCompact(latestProbe))}</strong>
            </div>
            ${
              latencyBreakdown
                ? `
                  <div class="cell-hover-row">
                    <span>延迟拆分</span>
                    <strong>${escapeHtml(latencyBreakdown)}</strong>
                  </div>
                `
                : ""
            }
            <div class="cell-hover-row">
              <span>详细说明</span>
              <strong>${escapeHtml(formatProbeLongSummary(latestProbe))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>最近时间</span>
              <strong>${escapeHtml(timeLabel)}</strong>
            </div>
            ${
              schedulerEnabled
                ? `
                  <div class="cell-hover-row">
                    <span>巡检调度</span>
                    <strong>${escapeHtml(scheduler.running ? "本轮执行中" : "已开启")}</strong>
                  </div>
                  <div class="cell-hover-row">
                    <span>下一轮预计</span>
                    <strong>${escapeHtml(nextProbeAt ? formatRelativeTime(nextProbeAt) : scheduler.next_run_at ? formatRelativeTime(scheduler.next_run_at) : "等待调度")}</strong>
                  </div>
                `
                : ""
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderNodeIdentityCell(node, options = {}) {
    const variant = options.variant || "ledger";
    const provider = node.labels?.provider || "未标记";
    const region = formatLocationDisplay(node.labels?.region, { scope: "region", style: "compact" });
    const accessMode = formatAccessMode(getAccessMode(node));
    const subline = variant === "preview" ? `${provider} / ${region} · ${accessMode}` : node.id;

    return `
      <div class="node-meta">
        <a class="node-name" href="/node.html?id=${encodeURIComponent(node.id)}">${escapeHtml(getNodeDisplayName(node))}</a>
        <span class="node-id ${variant === "preview" ? "" : "mono"}">${escapeHtml(subline)}</span>
      </div>
    `;
  }

  function renderNodePlacementCell(node) {
    const provider = node.labels?.provider || "未标记厂商";
    const region = formatLocationDisplay(node.labels?.region, {
      scope: "region",
      style: "compact",
      fallback: "未标记国家",
    });
    const accessMode = formatAccessMode(getAccessMode(node));
    const country = getNodeCountry(node);
    const routeSummary = formatRouteSummary(node, getRouteNodes());
    const primaryIpv4 = node?.facts?.public_ipv4 || "-";
    const primaryIpv6 = node?.facts?.public_ipv6 || "-";
    const privateIpv4 = node?.facts?.private_ipv4 || "-";
    const configuration = renderNodeConfigurationSummary(node);

    return `
      <div class="cell-hover-card placement-cell-card">
        <div class="node-meta node-meta-placement">
          <span class="node-name">${escapeHtml(provider)}</span>
          <span class="node-id">${escapeHtml(`${region} · ${accessMode}`)}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">接入归属</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>云厂商</span>
              <strong>${escapeHtml(provider)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>标签国家</span>
              <strong>${escapeHtml(region)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>落地国家</span>
              <strong>${escapeHtml(country)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>接入方式</span>
              <strong>${escapeHtml(accessMode)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>链路摘要</span>
              <strong>${escapeHtml(routeSummary)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>公网 IPv4</span>
              <strong class="mono">${escapeHtml(primaryIpv4)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>公网 IPv6</span>
              <strong class="mono">${escapeHtml(primaryIpv6)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>内网 IPv4</span>
              <strong class="mono">${escapeHtml(privateIpv4)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>配置摘要</span>
              <strong>${escapeHtml(configuration)}</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderNodeConfigurationSummary(node) {
    const cpu = node?.facts?.cpu_cores ? `${node.facts.cpu_cores}C` : null;
    const memory =
      Number.isFinite(Number(node?.facts?.memory_mb)) && Number(node.facts.memory_mb) > 0
        ? `${Math.round(Number(node.facts.memory_mb) / 1024)}G`
        : null;
    const disk =
      Number.isFinite(Number(node?.facts?.disk_gb)) && Number(node.facts.disk_gb) > 0
        ? `${Math.round(Number(node.facts.disk_gb))}G`
        : null;
    const summary = [cpu, memory, disk].filter(Boolean).join(" / ");
    return summary || "待补配置";
  }

  function renderNodeAssetCell(node, options = {}) {
    const compact = options.compact ?? false;
    const expiryDays = daysUntil(node.commercial?.expires_at);
    const expiryTone = getExpiryTone(expiryDays);
    const expiryLabel = formatExpiryCountdown(expiryDays);
    const renewal = formatRenewal(node.commercial?.auto_renew);
    const bandwidth = node.commercial?.bandwidth_mbps ? `${node.commercial.bandwidth_mbps} Mbps` : "未记录";
    const traffic = formatTraffic(node.commercial?.traffic_used_gb, node.commercial?.traffic_quota_gb);
    const costSnapshot =
      typeof getNodeCostSnapshot === "function" ? getNodeCostSnapshot(node.id) : null;
    const costLabel = costSnapshot
      ? formatCurrencyTotals(
          costSnapshot,
          costSnapshot.problems?.[0] || "待补",
        )
      : "待补";
    const costStatus = formatCostStatus(costSnapshot?.cost_status);
    const inlineMeta = compact ? renewal : [renewal, bandwidth].filter(Boolean).join(" · ");

    return `
      <div class="cell-hover-card asset-cell-card">
        <div class="asset-cell-inline">
          <span class="asset-expiry-pill tone-${expiryTone}">${escapeHtml(expiryLabel)}</span>
          <span class="asset-inline-note">${escapeHtml([inlineMeta, `月成本 ${costLabel}`].filter(Boolean).join(" · "))}</span>
        </div>
        <div class="cell-hover-panel">
          <div class="cell-hover-title">资产信息</div>
          <div class="cell-hover-grid">
            <div class="cell-hover-row">
              <span>到期日期</span>
              <strong>${escapeHtml(formatDate(node.commercial?.expires_at))}</strong>
            </div>
            <div class="cell-hover-row">
              <span>剩余时间</span>
              <strong>${escapeHtml(expiryLabel)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>续费方式</span>
              <strong>${escapeHtml(renewal)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>带宽</span>
              <strong>${escapeHtml(bandwidth)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>流量</span>
              <strong>${escapeHtml(traffic)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>月成本</span>
              <strong>${escapeHtml(costLabel)}</strong>
            </div>
            <div class="cell-hover-row">
              <span>成本状态</span>
              <strong>${escapeHtml(costStatus)}</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderNodeTableActions(node, options = {}) {
    // 会审 P0：动作一行化（打开终端 / 详情 / ⋯ 收纳危险项），行高从 105px 回到 ~48px；
    // 删除进 ⋯ 菜单，距高频动作更远，呼应 F4 统一方言的方向。
    return `
      <div class="table-actions node-table-actions">
        <a class="table-action-primary table-action-shell" href="${nodeShellHref(node.id)}">打开终端</a>
        <a class="table-action-inline" href="${nodeDetailHref(node.id)}">详情</a>
        ${
          options.allowDelete
            ? `
              <details class="node-row-menu node-table-action-menu">
                <summary class="table-action-pill node-table-action-more" aria-label="更多节点操作" title="更多操作">⋯</summary>
                <div class="node-row-menu-panel" role="menu" aria-label="节点操作">
                  <button class="node-row-menu-item danger" type="button" role="menuitem" data-delete-node="${escapeHtml(node.id)}">删除</button>
                </div>
              </details>
            `
            : ""
        }
      </div>
    `;
  }

  function nodeTable(nodes, options = {}) {
    const variant = options.variant || "ledger";
    const showPlacement = options.showPlacement ?? variant !== "preview";
    const isPreview = variant === "preview";
    const colgroup =
      isPreview
        ? `
            <colgroup>
              <col style="width:22%">
              <col style="width:18%">
              <col style="width:18%">
              <col style="width:14%">
              <col style="width:16%">
              <col style="width:12%">
            </colgroup>
          `
        : `
            <colgroup>
              <col style="width:20%">
              <col style="width:16%">
              <col style="width:26%">
              <col style="width:20%">
              <col style="width:18%">
            </colgroup>
          `;
    const rows = nodes
      .map(
        (node) =>
          isPreview
            ? `
              <tr>
                <td>${renderNodeIdentityCell(node, { variant })}</td>
                <td>${renderNodeStatusCell(node)}</td>
                ${showPlacement ? `<td>${renderNodePlacementCell(node)}</td>` : ""}
                <td>${renderPublicIpCell(node)}</td>
                <td>${renderNodeConfigurationCell(node)}</td>
                <td>${renderNodeAssetCell(node, { compact: true })}</td>
                <td>${renderNodeTableActions(node, { variant, allowDelete: options.allowDelete })}</td>
              </tr>
            `
            : `
              <tr>
                <td>${renderNodeIdentityCell(node, { variant })}</td>
                <td>${renderNodeStatusCell(node)}</td>
                <td>${renderNodePlacementCell(node)}</td>
                <td>${renderNodeAssetCell(node)}</td>
                <td>${renderNodeTableActions(node, { variant, allowDelete: options.allowDelete })}</td>
              </tr>
            `,
      )
      .join("");

    return `
      <div class="table-shell">
        <table class="list-table ${variant === "preview" ? "list-table-preview" : "list-table-ledger"}">
          ${colgroup}
          <thead>
            <tr>
              <th>节点</th>
              <th>状态</th>
              ${isPreview ? `${showPlacement ? "<th>归属</th>" : ""}<th>公网地址</th><th>配置</th><th>资产</th>` : "<th>归属与接入</th><th>资产</th>"}
              <th>操作</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  return {
    nodeTable,
    renderNodeAssetCell,
    renderNodeIdentityCell,
    renderNodePlacementCell,
    renderNodeStatusCell,
    renderNodeTableActions,
  };
}
