import {
  findCostItemByReleaseId,
  formatCurrencyTotals,
} from "../shared/cost-formatters.js";
import { getReleaseReachability } from "../shared/core-formatters.js";
import { confirmDialog, showToast } from "../components/feedback.js";

function createEmptyGroupDraft() {
  return {
    name: "",
    note: "",
    node_ids: [],
  };
}

export function createReleasesPageModule(dependencies) {
  const {
    appState,
    createConfigRelease,
    createNodeGroup,
    deleteNodeGroup,
    documentRef,
    escapeHtml,
    formatDate,
    formatDateTime,
    formatRelativeTime,
    page,
    refreshRuntimeData,
    renderCurrentContent,
    rollbackConfigRelease,
    statusClassName,
    statusText,
    updateNodeGroup,
  } = dependencies;

  const state = {
    filter: "",
    selectedGroupId: null,
    releaseMessage: null,
    groupMessage: null,
    rollbackBusyId: null,
  };

  function getSelectedGroup() {
    return appState.nodeGroups.find((item) => item.id === state.selectedGroupId) || null;
  }

  function getGroupDraft(group) {
    if (!group) {
      return createEmptyGroupDraft();
    }
    return {
      name: String(group.name || ""),
      note: String(group.note || ""),
      node_ids: Array.isArray(group.node_ids) ? group.node_ids : [],
    };
  }

  function getNodeName(nodeId) {
    const node = appState.nodes.find((item) => item.id === nodeId);
    return node?.name || node?.hostname || node?.id || nodeId;
  }

  function getProfileName(profileId) {
    return appState.proxyProfiles.find((profile) => profile.id === profileId)?.name || "未指定";
  }

  function getReleaseSummary(release) {
    return release?.summary && typeof release.summary === "object" ? release.summary : {};
  }

  function getAccessUserName(userId) {
    const user = appState.accessUsers.find((item) => item.id === userId);
    return user?.name || userId;
  }

  // 与后端 executeConfigRelease 一致：发布列表按新到旧排列，每个模板第一条 success 即当前生效版本。
  function getEffectiveReleaseByProfile() {
    const effective = new Map();
    for (const release of appState.configReleases) {
      if (String(release.status || "") !== "success" || !release.profile_id) {
        continue;
      }
      if (!effective.has(release.profile_id)) {
        effective.set(release.profile_id, release);
      }
    }
    return effective;
  }

  function isRollbackTarget(release, effectiveByProfile) {
    if (String(release.status || "") !== "success") {
      return false;
    }
    const effective = effectiveByProfile.get(release.profile_id);
    return Boolean(effective) && effective.id !== release.id;
  }

  function buildRollbackUserDelta(targetRelease, effectiveRelease) {
    const targetIds = Array.isArray(targetRelease?.access_user_ids) ? targetRelease.access_user_ids : [];
    const currentIds = Array.isArray(effectiveRelease?.access_user_ids)
      ? effectiveRelease.access_user_ids
      : [];
    const names = (ids) => ids.map((id) => getAccessUserName(id));
    return {
      lost: names(currentIds.filter((id) => !targetIds.includes(id))),
      restored: names(targetIds.filter((id) => !currentIds.includes(id))),
    };
  }

  function shortDigest(value) {
    const text = String(value || "").trim();
    return text ? text.slice(0, 8) : "未生成";
  }

  function formatApplySummary(summary) {
    const apply = summary.apply_summary || {};
    const landingCount = Number(summary.landing_node_count || summary.total_nodes || 0);
    const entryCount = Number(summary.entry_node_count || 0);
    const scopeSummary =
      entryCount > 0 ? `落地 ${landingCount} / 入口 ${entryCount}` : `节点 ${landingCount}`;
    return `${scopeSummary} · 成功 ${Number(apply.success || 0)} / 失败 ${Number(apply.failed || 0)} / 已应用 ${Number(apply.applied || 0)} / 仅渲染 ${Number(apply.rendered_only || 0)}`;
  }

  function renderReleaseDeployments(release) {
    const deployments = Array.isArray(release?.deployments) ? release.deployments : [];
    if (!deployments.length) {
      return '<div class="empty">该发布记录没有逐节点明细。</div>';
    }

    return `
      <div class="release-deployments">
        ${deployments
          .map((deployment) => {
            const roles = Array.isArray(deployment.route_roles)
              ? deployment.route_roles
              : [];
            const engine = deployment.artifact_engine || deployment.engine || null;
            const digest = deployment.config_digest || null;
            const reachabilityWarn =
              deployment.reachability === "failed" || deployment.reachability === "partial";
            return `
              <div class="release-deployment-row">
                <div class="release-deployment-main">
                  <strong>${escapeHtml(deployment.node_name || deployment.node_id || "-")}</strong>
                  <span class="${statusClassName(deployment.status)}">${statusText(deployment.status)}</span>
                  ${
                    reachabilityWarn
                      ? `<span class="badge badge-degraded">入口未通过</span>`
                      : ""
                  }
                  ${engine ? `<span class="pill">${escapeHtml(String(engine).toUpperCase())}</span>` : ""}
                  ${roles.length ? `<span class="tiny">角色 ${escapeHtml(roles.join(" / "))}</span>` : ""}
                </div>
                <div class="release-deployment-sub">
                  ${
                    digest
                      ? `<span class="tiny mono">digest ${escapeHtml(String(digest).slice(0, 8))}</span>`
                      : ""
                  }
                  ${
                    deployment.config_path
                      ? `<span class="tiny mono">${escapeHtml(deployment.config_path)}</span>`
                      : ""
                  }
                </div>
                ${
                  deployment.note
                    ? `<p class="tiny release-deployment-note">${escapeHtml(deployment.note)}</p>`
                    : ""
                }
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderReleaseMetaBadges(release, summary, effectiveByProfile) {
    const isEffective = effectiveByProfile.get(release.profile_id)?.id === release.id;
    return `
      <div class="ops-chip-list">
        <span class="pill">${escapeHtml(String(summary.engine || "managed").toUpperCase())}</span>
        <span class="pill">${escapeHtml(String(summary.action_type || "publish").toUpperCase())}</span>
        ${isEffective ? '<span class="pill">当前生效</span>' : ""}
        ${
          isRollbackTarget(release, effectiveByProfile)
            ? '<span class="pill" title="这条记录可以作为回滚目标：行尾「回滚到此版本」会把它存储的配置重新下发到节点。">可回滚</span>'
            : ""
        }
      </div>
    `;
  }

  function formatFailedNodesSample(summary) {
    const sample = Array.isArray(summary.failed_nodes_sample) ? summary.failed_nodes_sample : [];
    if (!sample.length) {
      return "";
    }

    return sample
      .map((item) => `${item.hostname || item.node_id || "unknown"} · ${item.reason_code || "publish_failed"}`)
      .join("；");
  }

  function getFilteredReleases() {
    const query = state.filter.trim().toLowerCase();
    if (!query) {
      return appState.configReleases;
    }
    const statusAliases = {
      成功: "success",
      可用: "success",
      失败: "failed",
      异常: "failed",
      执行中: "running",
      排队: "queued",
      排队中: "queued",
      部分: "partial",
      部分成功: "partial",
      已停用: "disabled",
      已过期: "expired",
    };
    const normalizedQuery = statusAliases[query] ? statusAliases[query] : query;
    return appState.configReleases.filter((release) =>
      [
        release.id,
        release.title,
        release.status,
        release.profile_id,
        release.operation_id,
        JSON.stringify(release.summary || {}),
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }

  function scrollToReleaseBuilder() {
    documentRef.getElementById("release-builder-panel")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function scrollToGroupForm() {
    documentRef.getElementById("node-group-form-panel")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  async function handleDeleteGroup(id) {
    const group = appState.nodeGroups.find((item) => item.id === id);
    if (!group) {
      return;
    }
    const confirmed = await confirmDialog({
      title: "删除节点组",
      message: `确认删除节点组“${group.name || group.id}”吗？`,
      confirmLabel: "删除",
      danger: true,
    });
    if (!confirmed) {
      return;
    }

    try {
      await deleteNodeGroup(group.id);
      if (state.selectedGroupId === group.id) {
        state.selectedGroupId = null;
      }
      state.groupMessage = {
        type: "success",
        text: `已删除节点组：${group.name || group.id}`,
      };
      await refreshRuntimeData();
      renderCurrentContent();
    } catch (error) {
      state.groupMessage = {
        type: "error",
        text: error instanceof Error ? error.message : "删除节点组失败",
      };
      renderCurrentContent();
    }
  }

  async function handleRollbackRelease(id) {
    const release = appState.configReleases.find((item) => item.id === id);
    if (!release || state.rollbackBusyId) {
      return;
    }

    const summary = getReleaseSummary(release);
    const effective = getEffectiveReleaseByProfile().get(release.profile_id) || null;
    const delta = buildRollbackUserDelta(release, effective);
    const detailLines = [
      `目标发布：${release.title || release.id} · ${formatDateTime(release.created_at)} · ${Number(
        summary.landing_node_count || summary.total_nodes || 0,
      )} 台节点`,
      `当前生效：${effective?.version || effective?.id || "无"}`,
    ];
    if (delta.lost.length) {
      detailLines.push(`注意：回滚后这些接入用户会暂时拿不到配置：${delta.lost.join("、")}`);
    }
    if (delta.restored.length) {
      detailLines.push(`回滚后会重新启用：${delta.restored.join("、")}`);
    }
    detailLines.push("回滚会重新下发目标发布存储的配置，并生成一条新的发布记录。");

    const confirmed = await confirmDialog({
      title: `回滚到 ${release.version || release.id}`,
      message: `确认把协议模板「${getProfileName(release.profile_id)}」回滚到 ${release.version || release.id}？${detailLines.join(" ")}`,
      confirmLabel: "回滚",
      danger: true,
    });
    if (!confirmed) {
      return;
    }

    state.rollbackBusyId = release.id;
    renderCurrentContent();

    try {
      const result = await rollbackConfigRelease(release.id, { operator: "console" });
      await refreshRuntimeData();
      const diff = getReleaseSummary(result?.release).rollback_diff || null;
      const lostNames = (diff?.lost_users || []).map((item) => item?.name || item?.id).filter(Boolean);
      state.releaseMessage = {
        type: "success",
        text: [
          result?.operation?.id
            ? `回滚发布已创建，执行回显 ID：${result.operation.id}`
            : "回滚发布已创建，等待执行链路返回。",
          lostNames.length ? `回滚后暂不可用的接入用户：${lostNames.join("、")}` : "",
        ]
          .filter(Boolean)
          .join(" "),
      };
    } catch (error) {
      state.releaseMessage = {
        type: "error",
        text: error instanceof Error ? error.message : "触发回滚失败",
      };
    } finally {
      state.rollbackBusyId = null;
      renderCurrentContent();
      scrollToReleaseBuilder();
    }
  }

  function renderGroupSummary(groupIds = []) {
    if (!groupIds.length) {
      return '<span class="tiny">未选择节点组</span>';
    }
    return `
      <div class="ops-chip-list">
        ${groupIds
          .slice(0, 3)
          .map((groupId) => `<span class="pill">${escapeHtml(appState.nodeGroups.find((group) => group.id === groupId)?.name || groupId)}</span>`)
          .join("")}
        ${groupIds.length > 3 ? `<span class="pill">+${groupIds.length - 3}</span>` : ""}
      </div>
    `;
  }

  function renderReleasesPage() {
    const selectedGroup = getSelectedGroup();
    const groupDraft = getGroupDraft(selectedGroup);
    const filteredReleases = getFilteredReleases();
    const runningCount = appState.configReleases.filter(
      (release) => String(release.status || "new") === "running",
    ).length;
    const nodeCoverage = new Set(
      appState.nodeGroups.flatMap((group) => (Array.isArray(group.node_ids) ? group.node_ids : [])),
    ).size;
    const selectedGroupNodeCount = Array.isArray(selectedGroup?.node_ids) ? selectedGroup.node_ids.length : 0;
    const releaseBuilderSummaryRows = [
      ["协议模板", `${appState.proxyProfiles.length} 套`],
      ["接入用户", `${appState.accessUsers.length} 个`],
      ["节点组", `${appState.nodeGroups.length} 个`],
      ["运行中发布", `${runningCount} 次`],
    ];
    const nodeGroupSummaryRows = selectedGroup
      ? [
          ["当前节点组", selectedGroup.name || selectedGroup.id],
          ["覆盖节点", `${selectedGroupNodeCount} 台`],
          ["备注", selectedGroup.note || "未填写"],
          ["适用方式", "供发布主流程复用"],
        ]
      : [
          ["当前节点组", "未选择"],
          ["覆盖节点", `${nodeCoverage} 台`],
          ["建议方式", "按入口 / 中转 / 落地区分"],
          ["适用方式", "先小组试发再放大"],
        ];
    const effectiveReleaseByProfile = getEffectiveReleaseByProfile();
    const rows = filteredReleases.length
      ? filteredReleases
          .map((release) => {
            const summary = getReleaseSummary(release);
            const canRollback = isRollbackTarget(release, effectiveReleaseByProfile);
            // 生效层已经判失败的记录不需要再说可达性，避免两层警示叠在一起。
            const reachability =
              String(release.status || "").toLowerCase() === "failed"
                ? null
                : getReleaseReachability(release);
            const rollbackDiff = summary.rollback_diff && typeof summary.rollback_diff === "object"
              ? summary.rollback_diff
              : null;
            const accessUserCount = Array.isArray(release.access_user_ids)
              ? release.access_user_ids.length
              : 0;
            const nodeGroupCount = Array.isArray(release.node_group_ids)
              ? release.node_group_ids.length
              : 0;
            const releaseCost = findCostItemByReleaseId(appState.costs.releases, release.id);
            return `
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${escapeHtml(release.title || release.id)}</span>
                    <span class="node-id mono">${escapeHtml(release.id || "-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <span class="${statusClassName(release.status)}">${statusText(release.status)}</span>
                    ${
                      reachability?.warn
                        ? `<span class="badge badge-degraded">${escapeHtml(reachability.label)}</span>`
                        : ""
                    }
                    ${
                      reachability?.status === "skipped"
                        ? `<span class="pill">${escapeHtml(reachability.label)}</span>`
                        : ""
                    }
                    <span class="tiny">${escapeHtml(summary.delivery_mode || "snapshot_only")}</span>
                    ${
                      reachability?.detail
                        ? `<span class="tiny">${escapeHtml(reachability.detail)}</span>`
                        : ""
                    }
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${escapeHtml(getProfileName(release.profile_id))}</strong>
                    <span class="tiny">${escapeHtml(`${accessUserCount} 个接入用户 / ${nodeGroupCount} 个节点组`)}</span>
                    ${
                      summary.change_summary
                        ? `<span class="tiny">${escapeHtml(summary.change_summary)}</span>`
                        : ""
                    }
                    ${
                      rollbackDiff?.lost_users?.length
                        ? `<span class="tiny">回滚后暂不可用：${escapeHtml(
                            rollbackDiff.lost_users
                              .map((item) => item?.name || item?.id)
                              .filter(Boolean)
                              .join("、"),
                          )}</span>`
                        : ""
                    }
                    <span class="tiny">估算月成本 ${escapeHtml(
                      formatCurrencyTotals(
                        releaseCost?.totals_by_currency,
                        releaseCost?.incomplete_node_count ? "部分节点成本缺失" : "待补",
                      ),
                    )}</span>
                  </div>
                  ${renderReleaseMetaBadges(release, summary, effectiveReleaseByProfile)}
                </td>
                <td>
                  ${renderGroupSummary(release.node_group_ids)}
                  <div class="ops-inline-meta">
                    <span class="tiny">${escapeHtml(formatApplySummary(summary))}</span>
                    <span class="tiny">单用户约 ${escapeHtml(
                      formatCurrencyTotals(
                        releaseCost?.per_user_totals_by_currency,
                        releaseCost?.active_access_user_count ? "待补" : "未参与分摊",
                      ),
                    )}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${escapeHtml(String(release.version || "v1"))}</strong>
                    <span class="tiny">${formatDateTime(release.created_at)} · digest ${escapeHtml(shortDigest(summary.config_digest_after))}</span>
                    ${
                      summary.based_on_release_id
                        ? `<span class="tiny">基线 ${escapeHtml(summary.based_on_release_id)}</span>`
                        : ""
                    }
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-release-toggle="${escapeHtml(release.id)}">逐节点</button>
                    ${
                      canRollback
                        ? `<button class="button ghost" type="button" data-release-rollback="${escapeHtml(release.id)}"${
                            state.rollbackBusyId ? " disabled" : ""
                          }>${state.rollbackBusyId === release.id ? "回滚中..." : "回滚到此版本"}</button>`
                        : ""
                    }
                    ${
                      release.operation_id
                        ? `<a class="button ghost" href="/terminal.html?operation_id=${encodeURIComponent(release.operation_id)}">查看回显</a>`
                        : '<span class="tiny">等待执行链路</span>'
                    }
                  </div>
                  ${
                    formatFailedNodesSample(summary)
                      ? `<div class="ops-inline-meta"><span class="tiny">失败样本：${escapeHtml(formatFailedNodesSample(summary))}</span></div>`
                      : ""
                  }
                </td>
              </tr>
              <tr class="release-detail-row" id="release-detail-${escapeHtml(release.id)}" hidden>
                <td colspan="6">
                  <div class="release-detail-body">
                    <div class="release-detail-head">
                      <strong>逐节点发布明细</strong>
                      <span class="tiny">${Array.isArray(release.deployments) ? release.deployments.length : 0} 台节点</span>
                    </div>
                    ${renderReleaseDeployments(release)}
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")
      : `
        <tr>
          <td colspan="6">
            <div class="empty">${
              appState.configReleases.length > 0
                ? "当前筛选条件下没有匹配的发布记录。"
                : "还没有发布记录。先选模板、用户和节点组发一版试试。"
            }</div>
          </td>
        </tr>
      `;
    const selectedGroupReleaseCount = selectedGroup
      ? appState.configReleases.filter((release) =>
          Array.isArray(release.node_group_ids) && release.node_group_ids.includes(selectedGroup.id),
        ).length
      : 0;
    const groupLedgerRows = appState.nodeGroups.length
      ? appState.nodeGroups
          .map((group) => {
            const groupNodeCount = Array.isArray(group.node_ids) ? group.node_ids.length : 0;
            const groupReleaseCount = appState.configReleases.filter((release) =>
              Array.isArray(release.node_group_ids) && release.node_group_ids.includes(group.id),
            ).length;
            return `
              <tr>
                <td>
                  <div class="node-meta">
                    <span class="node-name">${escapeHtml(group.name || group.id)}</span>
                    <span class="node-id mono">${escapeHtml(group.id || "-")}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${escapeHtml(String(groupNodeCount))} 台节点</strong>
                    <span class="tiny">${escapeHtml(
                      groupNodeCount
                        ? `${group.node_ids
                            .slice(0, 3)
                            .map((nodeId) => getNodeName(nodeId))
                            .join(" / ")}${groupNodeCount > 3 ? ` +${groupNodeCount - 3} 台未列出` : ""}`
                        : "等待纳入节点",
                    )}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${escapeHtml(String(groupReleaseCount))} 次</strong>
                    <span class="tiny">${groupReleaseCount ? "发布主流程可直接复用" : "尚未被发布引用"}</span>
                  </div>
                </td>
                <td>
                  <div class="ops-inline-meta">
                    <strong>${escapeHtml(group.note || "未填写")}</strong>
                    <span class="tiny">建议按入口 / 中转 / 落地或批次拆分</span>
                  </div>
                </td>
                <td>
                  <div class="ops-table-actions">
                    <button class="button ghost" type="button" data-node-group-edit="${escapeHtml(group.id)}">编辑</button>
                    <button class="button ghost" type="button" data-node-group-delete="${escapeHtml(group.id)}">删除</button>
                  </div>
                </td>
              </tr>
            `;
          })
          .join("")
      : `
        <tr>
          <td colspan="5">
            <div class="empty">还没有节点组。建议先按入口、中转、落地或供应商批次建组，再开始发布。</div>
          </td>
        </tr>
      `;

    return `
      <section class="metrics-grid fade-up">
        <article class="panel"><div class="panel-body"><div class="stat-label">发布记录</div><div class="stat-value">${appState.configReleases.length}</div><div class="stat-foot">每次配置下发都会在这里留下可追踪记录。</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">执行中</div><div class="stat-value">${runningCount}</div><div class="stat-foot">正在走任务 / SSH 执行链路的发布次数。</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">节点组</div><div class="stat-value">${appState.nodeGroups.length}</div><div class="stat-foot">当前第一版先支持静态节点组。</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">覆盖节点</div><div class="stat-value">${nodeCoverage}</div><div class="stat-foot">当前所有节点组覆盖到的唯一节点数。</div></div></article>
      </section>

      <section class="workspace fade-up ops-release-primary">
        <div class="stack">
          <article class="panel" id="release-builder-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>发起一次发布</h3>
                  <p>把接入用户、协议模板和节点组组合起来，形成一条可追踪的发布动作。</p>
                </div>
                <span class="pill">内部发布</span>
              </div>
              <div class="field-note">
                当前第一版真实发布会渲染 sing-box VLESS 配置，自动做节点侧校验、备份和重启；若节点还没装 sing-box，则先只落渲染产物。
              </div>

              <div class="release-builder-overview">
                ${releaseBuilderSummaryRows
                  .map(
                    ([label, value]) => `
                      <div class="release-builder-overview-card">
                        <span>${escapeHtml(label)}</span>
                        <strong>${escapeHtml(value)}</strong>
                      </div>
                    `,
                  )
                  .join("")}
              </div>

              <form id="config-release-form" class="ops-form-grid">
                <div class="field full">
                  <label for="config-release-title">发布标题</label>
                  <input id="config-release-title" name="title" placeholder="例如：香港入口 VLESS 用户首批下发" />
                </div>
                <div class="field full">
                  <label for="config-release-profile-id">协议模板</label>
                  <select id="config-release-profile-id" name="profile_id">
                    <option value="">请选择模板</option>
                    ${appState.proxyProfiles
                      .map(
                        (profile) => `
                          <option value="${escapeHtml(profile.id)}">${escapeHtml(profile.name || profile.id)}</option>
                        `,
                      )
                      .join("")}
                  </select>
                </div>
                <div class="field full">
                  <label>接入用户</label>
                  <details class="release-picker-section">
                    <summary>共 ${escapeHtml(String(appState.accessUsers.length))} 个接入用户，可展开滚动选择</summary>
                    <div class="ops-check-grid">
                      ${
                        appState.accessUsers.length
                          ? appState.accessUsers
                              .map(
                                (user) => `
                                  <label class="ops-check-card">
                                    <input type="checkbox" name="access_user_ids" value="${escapeHtml(user.id)}" />
                                    <span>
                                      <strong>${escapeHtml(user.name || user.id)}</strong>
                                      <span class="tiny">${escapeHtml(getProfileName(user.profile_id))}</span>
                                    </span>
                                  </label>
                                `,
                              )
                              .join("")
                          : '<div class="ops-empty-block">还没有接入用户，请先到“接入用户”页面创建。</div>'
                      }
                    </div>
                  </details>
                </div>
                <div class="field full">
                  <label>节点组</label>
                  <details class="release-picker-section">
                    <summary>共 ${escapeHtml(String(appState.nodeGroups.length))} 个节点组，可展开滚动选择</summary>
                    <div class="ops-check-grid">
                      ${
                        appState.nodeGroups.length
                          ? appState.nodeGroups
                              .map(
                                (group) => `
                                  <label class="ops-check-card">
                                    <input type="checkbox" name="node_group_ids" value="${escapeHtml(group.id)}" />
                                    <span>
                                      <strong>${escapeHtml(group.name || group.id)}</strong>
                                      <span class="tiny">${Array.isArray(group.node_ids) ? group.node_ids.length : 0} 台节点</span>
                                    </span>
                                  </label>
                                `,
                              )
                              .join("")
                          : '<div class="ops-empty-block">还没有节点组，请先在右侧创建。</div>'
                      }
                    </div>
                  </details>
                </div>
                <div class="field full">
                  <label for="config-release-note">发布备注</label>
                  <textarea id="config-release-note" name="note" placeholder="记录本次调整的范围、风险点和回滚说明。"></textarea>
                </div>
                <div class="ops-action-row">
                  <button class="button primary" type="submit">立即发布</button>
                </div>
                <div class="release-builder-links tiny">
                  缺接入用户或模板时，可前往
                  <a href="/access-users.html">接入用户</a>
                  /
                  <a href="/proxy-profiles.html">协议模板</a>
                  维护后再回来发版。
                </div>
              </form>

              ${
                state.releaseMessage
                  ? `
                    <div class="message ${state.releaseMessage.type}">
                      <div class="release-message-row">
                        <span>${escapeHtml(state.releaseMessage.text)}</span>
                        ${
                          state.releaseMessage.href
                            ? `<a class="button ghost" href="${escapeHtml(state.releaseMessage.href)}">${escapeHtml(
                                state.releaseMessage.actionLabel || "查看",
                              )}</a>`
                            : ""
                        }
                      </div>
                    </div>
                  `
                  : ""
              }
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>发布记录</h3>
                  <p>已经触发过的配置发布会在这里沉淀，并可直接跳回运维回显。</p>
                </div>
                <div class="field ops-inline-field">
                  <label for="release-filter">筛选</label>
                  <input id="release-filter" value="${escapeHtml(state.filter)}" placeholder="标题 / 状态 / Operation ID" />
                </div>
              </div>
              <div class="table-shell">
                <table>
                  <thead>
                    <tr><th>发布</th><th>状态</th><th>模板 / 用户</th><th>节点组</th><th>版本 / 时间</th><th>动作</th></tr>
                  </thead>
                  <tbody>${rows}</tbody>
                </table>
              </div>
            </div>
          </article>
        </div>

        <aside class="aside-stack ops-release-rail">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${selectedGroup ? "当前发布焦点" : "桌面工作流"}</h3>
                  <p>${selectedGroup ? "先确认节点组语义，再回到发版主流程发起真实下发。" : "首屏先看发布主流程，节点组维护放到下一段单独处理。"} </p>
                </div>
              </div>
              ${
                selectedGroup
                  ? `
                    <div class="release-focus-summary">
                      <div class="release-focus-strip">
                        <span class="eyebrow">当前节点组</span>
                        <strong>${escapeHtml(selectedGroup.name || selectedGroup.id)}</strong>
                        <p class="tiny mono">${escapeHtml(selectedGroup.id || "-")}</p>
                      </div>
                      <div class="detail-kv">
                        <div class="kv-row"><span>覆盖节点</span><strong>${escapeHtml(String(selectedGroupNodeCount))} 台</strong></div>
                        <div class="kv-row"><span>被引用发布</span><strong>${escapeHtml(String(selectedGroupReleaseCount))} 次</strong></div>
                        <div class="kv-row"><span>备注</span><strong>${escapeHtml(selectedGroup.note || "未填写")}</strong></div>
                        <div class="kv-row"><span>用途</span><strong>发布主流程复用</strong></div>
                      </div>
                    </div>
                  `
                  : `
                    <div class="event-list">
                      <div class="event"><strong>先维护主数据</strong><p>把入口、中转、落地节点先拆成组，后续发布范围和回滚才稳定。</p></div>
                      <div class="event"><strong>再进入发版</strong><p>模板、接入用户和节点组都准备好后，首屏就只做发布动作，不把编辑表单塞在旁边。</p></div>
                    </div>
                  `
              }
              <div class="ops-action-row">
                <button class="button primary" type="button" id="focus-release-builder">回到发版主流程</button>
                <button class="button ghost" type="button" id="focus-node-group-form">${selectedGroup ? "继续编辑节点组" : "新建节点组"}</button>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>节点组概览</h3>
                  <p>首屏只保留节点组概览和跳转入口，不把整套编辑流程压在发布旁边。</p>
                </div>
                <button class="button" type="button" id="node-group-create-empty">新建节点组</button>
              </div>
              <div class="release-group-overview">
                ${nodeGroupSummaryRows
                  .map(
                    ([label, value]) => `
                      <div class="release-group-overview-card">
                        <span>${escapeHtml(label)}</span>
                        <strong>${escapeHtml(String(value || "-"))}</strong>
                      </div>
                    `,
                  )
                  .join("")}
              </div>
              <div class="release-group-callout">
                <strong>${selectedGroup ? "当前正在维护选中节点组" : "建议先建组再发版"}</strong>
                <p>${escapeHtml(
                  selectedGroup
                    ? "节点组变更后，后续发布会直接复用新的范围，不需要重复手选节点。"
                    : "把入口、中转、落地或供应商批次拆成节点组后，发布回滚和分批验证都会更稳。",
                )}</p>
              </div>
              <div class="ops-soft-list">
                ${
                  appState.nodeGroups.length
                    ? appState.nodeGroups
                        .slice(0, 6)
                        .map(
                          (group) => `
                            <button class="ops-soft-item" type="button" data-node-group-edit="${escapeHtml(group.id)}">
                              <span class="ops-soft-main">
                                <strong>${escapeHtml(group.name || group.id)}</strong>
                                <span class="tiny">${Array.isArray(group.node_ids) ? group.node_ids.length : 0} 台节点</span>
                              </span>
                              <span class="${statusClassName(group.status || "active")}">${statusText(group.status || "active")}</span>
                            </button>
                          `,
                        )
                        .join("")
                    : '<div class="ops-empty-block">还没有节点组，建议先按入口地区、中转用途或供应商批次分组。</div>'
                }
                ${
                  appState.nodeGroups.length > 6
                    ? `<div class="tiny release-soft-list-foot">还有 ${escapeHtml(String(appState.nodeGroups.length - 6))} 个节点组可在下方维护区查看。</div>`
                    : ""
                }
              </div>
            </div>
          </article>

        </aside>
      </section>

      <section class="workspace fade-up ops-release-groups-stage">
        <article class="panel">
          <div class="panel-body">
            <div class="panel-title">
              <div>
                <h3>节点组维护区</h3>
                <p>把节点组台账和编辑器放到独立工作区，避免和发布记录争抢首屏宽度。</p>
              </div>
            </div>
            <div class="table-shell">
              <table>
                <thead>
                  <tr><th>节点组</th><th>覆盖节点</th><th>被引用发布</th><th>备注</th><th>操作</th></tr>
                </thead>
                <tbody>${groupLedgerRows}</tbody>
              </table>
            </div>
          </div>
        </article>

        <aside class="aside-stack">
          <article class="panel" id="node-group-form-panel">
            <div class="panel-body">
              <div class="panel-title">
                <div>
                  <h3>${selectedGroup ? "编辑节点组" : "新建节点组"}</h3>
                  <p>${selectedGroup ? "调整组内节点后，后续发布会直接使用最新范围。" : "静态节点组先够用，后面再补自动规则。"} </p>
                </div>
                ${selectedGroup ? `<span class="pill mono">${escapeHtml(selectedGroup.id)}</span>` : ""}
              </div>

              <form id="node-group-form" class="ops-form-grid">
                <div class="field full">
                  <label for="node-group-name">节点组名称</label>
                  <input id="node-group-name" name="name" value="${escapeHtml(groupDraft.name)}" placeholder="例如：香港入口 / 日本落地 / 需中转节点" />
                </div>
                <div class="field full">
                  <label for="node-group-note">备注</label>
                  <textarea id="node-group-note" name="note" placeholder="记录用途、地域或链路角色。">${escapeHtml(groupDraft.note)}</textarea>
                </div>
                <div class="field full">
                  <label>节点范围</label>
                  <div class="ops-check-grid ops-node-check-grid">
                    ${
                      appState.nodes.length
                        ? appState.nodes
                            .map(
                              (node) => `
                                <label class="ops-check-card">
                                  <input
                                    type="checkbox"
                                    name="node_ids"
                                    value="${escapeHtml(node.id)}"
                                    ${groupDraft.node_ids.includes(node.id) ? "checked" : ""}
                                  />
                                  <span>
                                    <strong>${escapeHtml(node.name || node.hostname || node.id)}</strong>
                                    <span class="tiny">${escapeHtml(node.labels?.country || node.networking?.entry_region || "未标记区域")}</span>
                                  </span>
                                </label>
                              `,
                            )
                            .join("")
                        : '<div class="ops-empty-block">当前还没有纳管节点，节点组会在接管更多机器后变得更有用。</div>'
                    }
                  </div>
                </div>
                <div class="ops-action-row">
                  <button class="button primary" type="submit">${selectedGroup ? "保存节点组" : "创建节点组"}</button>
                  <button class="button" type="button" id="node-group-form-reset">重置</button>
                  ${
                    selectedGroup
                      ? '<button class="button ghost" type="button" id="node-group-delete-current">删除当前节点组</button>'
                      : ""
                  }
                </div>
              </form>

              ${
                state.groupMessage
                  ? `<div class="message ${state.groupMessage.type}">${escapeHtml(state.groupMessage.text)}</div>`
                  : ""
              }
            </div>
          </article>
        </aside>
      </section>
    `;
  }

  function setupReleasesPage() {
    if (page !== "releases") {
      return;
    }

    documentRef.getElementById("focus-release-builder")?.addEventListener("click", () => {
      scrollToReleaseBuilder();
    });

    documentRef.getElementById("focus-node-group-form")?.addEventListener("click", () => {
      state.groupMessage = null;
      if (!state.selectedGroupId) {
        renderCurrentContent();
      }
      scrollToGroupForm();
    });

    documentRef.getElementById("release-filter")?.addEventListener("input", (event) => {
      state.filter = event.currentTarget.value;
      clearTimeout(state._filterTimer);
      state._filterTimer = setTimeout(() => {
        renderCurrentContent();
        const input = documentRef.getElementById("release-filter");
        if (input) {
          input.focus();
          const restoreAt = Math.min(state.filter.length, input.value.length);
          input.setSelectionRange(restoreAt, restoreAt);
        }
      }, 260);
    });

    documentRef.querySelectorAll("[data-release-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const releaseId = button.getAttribute("data-release-toggle");
        const detailRow = documentRef.getElementById(`release-detail-${releaseId}`);
        if (!detailRow) {
          return;
        }
        const willShow = detailRow.hidden;
        detailRow.hidden = !willShow;
        button.textContent = willShow ? "收起" : "逐节点";
      });
    });

    documentRef.querySelectorAll("[data-release-rollback]").forEach((button) => {
      button.addEventListener("click", (event) => {
        handleRollbackRelease(event.currentTarget.dataset.releaseRollback || "");
      });
    });

    documentRef.getElementById("node-group-create-empty")?.addEventListener("click", () => {
      state.selectedGroupId = null;
      state.groupMessage = null;
      renderCurrentContent();
      scrollToGroupForm();
    });

    documentRef.querySelectorAll("[data-node-group-edit]").forEach((button) => {
      button.addEventListener("click", (event) => {
        state.selectedGroupId = event.currentTarget.dataset.nodeGroupEdit || null;
        state.groupMessage = null;
        renderCurrentContent();
        scrollToGroupForm();
      });
    });

    documentRef.querySelectorAll("[data-node-group-delete]").forEach((button) => {
      button.addEventListener("click", (event) => {
        handleDeleteGroup(event.currentTarget.dataset.nodeGroupDelete || "");
      });
    });

    documentRef.getElementById("node-group-form-reset")?.addEventListener("click", () => {
      state.selectedGroupId = null;
      state.groupMessage = null;
      renderCurrentContent();
    });

    documentRef.getElementById("node-group-delete-current")?.addEventListener("click", () => {
      if (state.selectedGroupId) {
        handleDeleteGroup(state.selectedGroupId);
      }
    });

    documentRef.getElementById("node-group-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        type: "static",
        node_ids: formData.getAll("node_ids").map((item) => String(item)),
        note: String(formData.get("note") || "").trim() || null,
      };

      if (!payload.name) {
        showToast("请先填写节点组名称。", { tone: "danger" });
        return;
      }

      const isEditing = Boolean(state.selectedGroupId);
      const previousGroup = isEditing
        ? appState.nodeGroups.find((item) => item.id === state.selectedGroupId) || null
        : null;

      try {
        const result = isEditing
          ? await updateNodeGroup(state.selectedGroupId, payload)
          : await createNodeGroup(payload);
        await refreshRuntimeData();
        state.selectedGroupId = result?.id || state.selectedGroupId;

        // 后端 PATCH 响应带信息性 warnings：节点组被当前生效发布引用时缩容，
        // 真实拓扑会在下次发布前悄悄变；这里给出等价的可读提示。
        const removedCount = previousGroup
          ? (Array.isArray(previousGroup.node_ids) ? previousGroup.node_ids : [])
              .filter((nodeId) => !payload.node_ids.includes(nodeId)).length
          : 0;
        const referencingEffectiveRelease = removedCount > 0
          ? [...getEffectiveReleaseByProfile().values()].find(
              (release) =>
                Array.isArray(release.node_group_ids) &&
                release.node_group_ids.includes(state.selectedGroupId),
            ) || null
          : null;

        if (referencingEffectiveRelease) {
          state.groupMessage = {
            type: "info",
            text:
              `节点组已保存，但已移除 ${removedCount} 台节点，且该组仍被当前生效发布 ` +
              `${referencingEffectiveRelease.version || referencingEffectiveRelease.id} 引用；` +
              "生效拓扑与节点组会不一致，建议尽快重新发布。",
          };
        } else {
          state.groupMessage = {
            type: "success",
            text: isEditing ? "节点组已保存。" : "节点组已创建。",
          };
        }
        if (!isEditing && result?.id) {
          state.selectedGroupId = result.id;
        }
        renderCurrentContent();
        scrollToGroupForm();
      } catch (error) {
        state.groupMessage = {
          type: "error",
          text: error instanceof Error ? error.message : "保存节点组失败",
        };
        renderCurrentContent();
        scrollToGroupForm();
      }
    });

    documentRef.getElementById("config-release-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton?.dataset.submitting === "true") {
        return;
      }

      const formData = new FormData(form);
      const payload = {
        title: String(formData.get("title") || "").trim(),
        profile_id: String(formData.get("profile_id") || "").trim() || null,
        access_user_ids: formData.getAll("access_user_ids").map((item) => String(item)),
        node_group_ids: formData.getAll("node_group_ids").map((item) => String(item)),
        note: String(formData.get("note") || "").trim() || null,
        operator: "console",
      };

      if (!payload.title) {
        showToast("请先填写发布标题。", { tone: "danger" });
        return;
      }

      if (!payload.profile_id) {
        showToast("请先选择协议模板。", { tone: "danger" });
        return;
      }

      if (!payload.access_user_ids.length) {
        showToast("请至少选择一个接入用户。", { tone: "danger" });
        return;
      }

      if (!payload.node_group_ids.length) {
        showToast("请至少选择一个节点组。", { tone: "danger" });
        return;
      }

      if (submitButton) {
        submitButton.dataset.submitting = "true";
        submitButton.disabled = true;
        submitButton.textContent = "发布中...";
      }

      try {
        const result = await createConfigRelease(payload);
        await refreshRuntimeData();
        const onlyAccessUserId =
          payload.access_user_ids.length === 1 ? payload.access_user_ids[0] : null;
        state.releaseMessage = {
          type: "success",
          text: result?.operation?.id
            ? `发布已创建，执行回显 ID：${result.operation.id}`
            : "发布已创建，等待执行链路返回。",
          actionLabel: onlyAccessUserId ? "查看订阅" : null,
          href: onlyAccessUserId
            ? `/access-users.html?user_id=${encodeURIComponent(onlyAccessUserId)}&share=1`
            : null,
        };
        form.reset();
        renderCurrentContent();
        scrollToReleaseBuilder();
      } catch (error) {
        state.releaseMessage = {
          type: "error",
          text: error instanceof Error ? error.message : "触发发布失败",
        };
        renderCurrentContent();
        scrollToReleaseBuilder();
      } finally {
        if (submitButton) {
          delete submitButton.dataset.submitting;
          submitButton.disabled = false;
          submitButton.textContent = "立即发布";
        }
      }
    });
  }

  return {
    renderReleasesPage,
    setupReleasesPage,
  };
}
