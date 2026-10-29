import "./js/components/feedback.js";
import {
  daysUntil,
  escapeHtml,
  formatDate,
  formatDateInput,
  formatDateTime,
  formatDuration,
  formatOperationMode,
  formatRelativeTime,
  formatRenewal,
  formatTokenUsage,
  formatTraffic,
  formatExitCode,
  getEffectiveTokenStatus,
  maskTokenValue,
  normalizeOperationOutput,
  resolveDurationMs,
  resolveTransportLabel,
  shellQuote,
  shellStatusClassName,
  shellStatusText,
  statusClassName,
  statusText,
  summarizeOperationExitCode,
  summarizeOperationTransport,
  toNumberOrNull,
} from "./js/shared/core-formatters.js";
import {
  formatAccessMode,
  formatManagementAccessMode,
  formatDiskConfig,
  formatExpiryCountdown,
  formatIpSourceLabel,
  formatMemoryConfig,
  formatNodeConfiguration,
  formatNodeConfigMeta,
  formatNodeConfigSpecs,
  formatNodeIpOwnershipSummary,
  formatNodeSshPort,
  getAccessMode,
  getExpiryTone,
  getNodeDisplayName,
  getPrimaryPublicIpRecord,
  getPublicIpRecords,
  shortenIpAddress,
} from "./js/shared/node-formatters.js";
import { createHoverPanelsModule } from "./js/shared/hover-panels.js";
import {
  formatProbeCapability,
  formatProbeLatencyBreakdown,
  formatProbeLongSummary,
  formatNodeStatusProbeSummary,
  formatProbeStageCompact,
  formatProbeSummary,
  formatProbeType,
  getProbeSshStage,
  getProbeTcpStage,
  normalizeProbeCode,
  probeReasonLabel,
  probeStageLabel,
} from "./js/shared/probe-formatters.js";
import {
  buildCurvePath,
  buildRelayGroups,
  buildRouteGraph,
  formatRouteSummary,
  getCountryStats,
  getNodeCountry,
  getRelayDisplayName,
  resolveRelayNode,
} from "./js/shared/route-helpers.js";
import {
  getDiagnosticsForNode,
  formatTaskRound,
  getProbesForNode,
  getTaskDisplayTitle,
  getTasksForNode,
  getTaskSummary,
  resolveTaskNode,
  taskStatusClassName,
  taskStatusText,
} from "./js/shared/task-helpers.js";
import {
  appState,
  getBootstrapScriptUrl,
  getCollectionHealth,
  getPlatformBaseUrl,
  getProbeSchedulerState,
  getPlatformSshKeyState,
  getPrimaryBootstrapToken,
  registerRuntimeStoreHooks,
  setDiagnostics,
  setOperations,
  setPlatformContext,
  setProbes,
  sortDiagnostics,
  sortProbes,
  sortTasks,
  upsertBootstrapToken,
  upsertDiagnostic,
  upsertNode,
  upsertTask,
} from "./js/store/runtime-store.js";
import {
  createAccessUser,
  createConfigRelease,
  createNodeGroup,
  createProvider,
  createProxyProfile,
  createSystemTemplate,
  createSystemUser,
  applySystemTemplate,
  collectNodeMetrics,
  deleteAccessUser,
  deleteNodeGroup,
  deleteProvider,
  deleteProxyProfile,
  deleteSystemTemplate,
  deleteSystemUser,
  getAccessUserShare,
  hydrateRuntimeStore,
  regenerateAccessUserShareToken,
  refreshMetrics,
  refreshOperations,
  refreshRuntimeData,
  rollbackConfigRelease,
  runNodeDiagnostic,
  applySystemUsers,
  updateAccessUser,
  updateNodeGroup,
  updateProvider,
  updateProxyProfile,
  updateSystemTemplate,
  updateSystemUser,
} from "./js/services/runtime-api.js";
import {
  buildLoginUrl,
  fetchWithAuth,
  getOperatorDisplayName,
  isUnauthorizedError,
  logoutOperator,
  requireOperatorSession,
} from "./js/auth/auth-client.js";
import { createNodeDetailActionsModule } from "./js/actions/node-detail-actions.js";
import { createNodeTableRenderer } from "./js/components/node-table.js";
import { createShellTemplateModule } from "./js/layout/shell-template.js";
import { createNodeAssetModalsModule } from "./js/modals/node-asset-modals.js";
import { createProvisioningModalsModule } from "./js/modals/provisioning-modals.js";
import { createOverviewPageRenderer } from "./js/pages/overview-page.js";
import { createOverviewCockpitEngine } from "./js/pages/overview-cockpit-engine.js";
import { createAccessUsersPageModule } from "./js/pages/access-users-page.js";
import { createNodeCellHelpersModule } from "./js/pages/node-cell-helpers.js";
import { createNodeDetailPageRenderer } from "./js/pages/node-detail-page.js";
import { createNodeShellPageModule } from "./js/pages/node-shell-page.js";
import { createMetricsPageModule } from "./js/pages/metrics-page.js";
import { createNodesPageModule } from "./js/pages/nodes-page.js";
import { createProvidersPageModule } from "./js/pages/providers-page.js";
import { createPageRenderRuntime } from "./js/pages/page-render-runtime.js";
import { createProxyProfilesPageModule } from "./js/pages/proxy-profiles-page.js";
import { createReleasesPageModule } from "./js/pages/releases-page.js";
import { createRoutesPageModule } from "./js/pages/routes-page.js";
import { createSettingsPageModule } from "./js/pages/settings-page.js";
import { createSystemTemplatesPageModule } from "./js/pages/system-templates-page.js";
import { createSystemUsersPageModule } from "./js/pages/system-users-page.js";
import { createTerminalPageModule } from "./js/pages/terminal-page.js";
import { createTasksPageModule } from "./js/pages/tasks-page.js";
import { createTokensPageModule } from "./js/pages/tokens-page.js";
import { createPlatformSshPageModule } from "./js/platform/platform-ssh-page.js";
import { createNodeNavigationModule } from "./js/shared/node-navigation.js";
import { createNodeShellRuntimeModule } from "./js/shell/node-shell-runtime.js";
import {
  applyThemePreference,
  setThemePreference,
  setupThemePreferenceControls,
} from "./js/shared/theme-preference.js";

applyThemePreference(undefined, { notify: false });

const page = document.body.dataset.page || "overview";
const authFetch = (input, init = {}) => fetchWithAuth(input, init, { windowRef: window });

const pageMeta = {
  overview: {
    title: "总览",
    subtitle: "先看控制面健康与异常队列，再进节点清单处理具体机器。",
    actions: [
      { label: "刷新", kind: "default", id: "page-refresh" },
      { label: "手动录入节点", kind: "default", id: "open-manual-modal" },
      { label: "纳管新节点", kind: "primary", id: "open-enroll-modal" },
    ],
  },
  nodes: {
    title: "节点清单",
    subtitle: "统一查看节点状态、配置规格、到期信息和接入链路。",
    actions: [
      { label: "批量终端", kind: "default", href: "/terminal.html" },
      { label: "手动录入节点", kind: "default", id: "open-manual-modal" },
      { label: "纳管新节点", kind: "primary", id: "open-enroll-modal" },
    ],
  },
  "node-detail": {
    title: "节点详情",
    subtitle: "查看单个节点的事实信息、状态、最近任务和后续动作。",
    actions: [
      { label: "返回节点清单", kind: "default", href: "/nodes.html" },
    ],
  },
  shell: {
    title: "节点终端",
    subtitle: "为单台节点打开独立 Web Shell，会话、回显和快捷操作都单独承载。",
    actions: [
      { label: "返回节点清单", kind: "default", href: "/nodes.html" },
      { label: "批量终端", kind: "default", href: "/terminal.html" },
    ],
  },
  tasks: {
    title: "任务中心",
    subtitle: "把初始化、重试、修复、纳管这些动作变成可追踪的任务流。",
    actions: [
      { label: "批量执行", kind: "default", href: "/terminal.html" },
      { label: "管理系统模板", kind: "default", href: "/system-templates.html" },
    ],
  },
  metrics: {
    title: "节点监控",
    subtitle: "看每台机器实际被配额卡在哪：CPU、内存、磁盘、流量，以及谁在监听端口。",
    actions: [
      { label: "刷新", kind: "default", id: "metrics-reload" },
      { label: "全部采集", kind: "primary", id: "metrics-collect-all" },
    ],
  },
  terminal: {
    title: "运维终端",
    subtitle: "在一个控制台里批量挑选节点、下发命令或脚本，并查看逐台回显结果。",
    actions: [
      { label: "返回节点清单", kind: "default", href: "/nodes.html" },
    ],
  },
  tokens: {
    title: "注册令牌",
    subtitle: "用可审计、可失效、可分组的令牌管理节点入网入口。",
    actions: [
      { label: "创建新令牌", kind: "primary", id: "open-token-modal" },
    ],
  },
  providers: {
    title: "云厂商",
    subtitle: "管理供应商账户、区域、自动建机能力和到期信息来源。",
    actions: [
      { label: "同步云资源", kind: "default", id: "providers-sync-placeholder" },
      { label: "接入新厂商", kind: "primary", id: "focus-provider-form" },
    ],
  },
  "access-users": {
    title: "接入用户",
    subtitle: "集中维护代理接入身份、有效期、挂载模板和投放范围。",
    actions: [
      { label: "查看发布中心", kind: "default", href: "/releases.html" },
      { label: "新建接入用户", kind: "primary", id: "focus-access-user-form" },
    ],
  },
  "system-users": {
    title: "节点账号",
    subtitle: "集中维护下发到节点的 Linux/SSH 账号、sudo 权限和默认投放范围。",
    actions: [
      { label: "查看运维终端", kind: "default", href: "/terminal.html" },
      { label: "批量下发", kind: "default", id: "focus-system-user-apply" },
      { label: "新建节点账号", kind: "primary", id: "focus-system-user-form" },
    ],
  },
  "system-templates": {
    title: "系统模板",
    subtitle: "沉淀一键初始化、系统基线和批量运维脚本，统一下发到节点。",
    actions: [
      { label: "查看运维终端", kind: "default", href: "/terminal.html" },
      { label: "批量下发", kind: "default", id: "focus-system-template-apply" },
      { label: "新建系统模板", kind: "primary", id: "focus-system-template-form" },
    ],
  },
  "proxy-profiles": {
    title: "协议模板",
    subtitle: "维护 VLESS 等协议模板，把端口、传输和安全参数统一起来。",
    actions: [
      { label: "查看接入用户", kind: "default", href: "/access-users.html" },
      { label: "新建协议模板", kind: "primary", id: "focus-proxy-profile-form" },
    ],
  },
  releases: {
    title: "发布中心",
    subtitle: "把用户、模板和节点组拼成一次可追踪的配置发布动作。",
    actions: [
      { label: "管理节点组", kind: "default", id: "focus-node-group-form" },
      { label: "发起发布", kind: "primary", id: "focus-release-builder" },
    ],
  },
  routes: {
    title: "中转拓扑",
    subtitle: "把直连节点和经中转节点分开看，避免链路关系只留在备注里。",
    actions: [
      { label: "返回节点清单", kind: "default", href: "/nodes.html" },
      { label: "手动录入节点", kind: "primary", id: "open-manual-modal" },
    ],
  },
  settings: {
    title: "设置",
    subtitle: "查看控制面账号、网页外观、访问地址和平台运行能力。",
    actions: [],
  },
};

let nodeShellAutoLaunchHandled = false;
let pageRenderRuntime = null;
const { getCurrentNode, nodeDetailHref, nodeShellHref } = createNodeNavigationModule({
  windowRef: window,
});

function renderCurrentContent() {
  return pageRenderRuntime?.renderCurrentContent();
}

async function renderPage() {
  return pageRenderRuntime?.renderPage();
}

const {
  assetModalTemplate,
  manualModalTemplate,
  setupAssetModal,
  setupManualModal,
} = createNodeAssetModalsModule({
  appState,
  documentRef: document,
  escapeHtml,
  fetchImpl: authFetch,
  formatDateInput,
  getCurrentNode,
  getNodeDisplayName,
  page,
  refreshRuntimeData,
  renderCurrentContent,
  toNumberOrNull,
  upsertNode,
});

const {
  enrollModalTemplate,
  formatPlatformPublicKeyPreview,
  formatPlatformSshBootstrapState,
  formatPlatformSshSource,
  getBootstrapCommand,
  getBootstrapEnrollCommand,
  getBootstrapMirrorCommand,
  getBootstrapPrepareCommand,
  platformSshStatusClass,
  platformSshStatusLabel,
  refreshBootstrapCommandDom,
  renderBootstrapCommandPair,
  setupModal,
  setupTokenModal,
  shouldShowBootstrapHero,
  shouldShowProvisioningChips,
  tokenModalTemplate,
} = createProvisioningModalsModule({
  appState,
  documentRef: document,
  escapeHtml,
  fetchImpl: authFetch,
  getBootstrapScriptUrl,
  getPlatformBaseUrl,
  getPlatformSshKeyState,
  getPrimaryBootstrapToken,
  navigatorRef: navigator,
  page,
  renderCurrentContent,
  shellQuote,
  toNumberOrNull,
  upsertBootstrapToken,
  windowRef: window,
});

const { renderNodeConfigurationCell, renderPublicIpCell } = createNodeCellHelpersModule({
  escapeHtml,
  formatIpSourceLabel,
  formatNodeConfigMeta,
  formatNodeConfigSpecs,
  formatNodeConfiguration,
  formatNodeSshPort,
  getPrimaryPublicIpRecord,
  getPublicIpRecords,
  shortenIpAddress,
});
const {
  renderPlatformSshPanel,
  renderPlatformSshSummaryPanel,
  setupPlatformKeyActions,
} = createPlatformSshPageModule({
  documentRef: document,
  escapeHtml,
  fetchImpl: authFetch,
  formatPlatformPublicKeyPreview,
  formatPlatformSshBootstrapState,
  formatPlatformSshSource,
  getPlatformSshKeyState,
  navigatorRef: navigator,
  platformSshStatusClass,
  platformSshStatusLabel,
  renderCurrentContent,
  setPlatformContext,
  windowRef: window,
});

const { buildNodeRecommendations, nodeTable } = createNodeTableRenderer({
  daysUntil,
  escapeHtml,
  formatAccessMode,
  formatDate,
  formatExpiryCountdown,
  formatProbeCapability,
  formatProbeLatencyBreakdown,
  formatProbeLongSummary,
  formatNodeStatusProbeSummary,
  formatProbeStageCompact,
  formatProbeSummary,
  formatProbeType,
  formatRelativeTime,
  formatRenewal,
  formatRouteSummary,
  formatTraffic,
  getAccessMode,
  getExpiryTone,
  getLatestProbeForNode: (node) => getProbesForNode(node, appState.probes, sortProbes)[0] || null,
  getNodeCountry,
  getNodeCostSnapshot: (nodeId) =>
    appState.costs.nodes.find((item) => item.node_id === nodeId) || null,
  getNodeDisplayName,
  getProbeSchedulerState,
  getProbeSshStage,
  getRouteNodes: () => appState.nodes,
  nodeDetailHref,
  nodeShellHref,
  normalizeProbeCode,
  renderNodeConfigurationCell,
  renderPublicIpCell,
  statusClassName,
  statusText,
});
const { setupHoverPanels } = createHoverPanelsModule({
  documentRef: document,
  windowRef: window,
});
const {
  renderCountryDistribution,
  renderRouteGraph,
  renderRoutesPage,
  setupRoutesPage,
} = createRoutesPageModule({
  buildCurvePath,
  buildRelayGroups,
  buildRouteGraph,
  documentRef: document,
  escapeHtml,
  formatRouteSummary,
  getAccessMode,
  getCountryStats,
  getNodeCountry,
  getNodeDisplayName,
  nodeTable,
  statusClassName,
  statusText,
  windowRef: window,
});
const { renderTokensPage, setupTokensPage } = createTokensPageModule({
  appState,
  daysUntil,
  documentRef: document,
  escapeHtml,
  fetchImpl: authFetch,
  formatDate,
  formatRelativeTime,
  formatTokenUsage,
  getBootstrapCommand,
  getBootstrapEnrollCommand,
  getBootstrapMirrorCommand,
  getBootstrapPrepareCommand,
  getEffectiveTokenStatus,
  getPrimaryBootstrapToken,
  maskTokenValue,
  navigatorRef: navigator,
  page,
  renderBootstrapCommandPair,
  renderCurrentContent,
  renderPlatformSshPanel,
  renderPlatformSshSummaryPanel,
  statusClassName,
  statusText,
  upsertBootstrapToken,
  windowRef: window,
});
const {
  renderNodesPage,
  setupNodesFilters,
} = createNodesPageModule({
  appState,
  daysUntil,
  documentRef: document,
  getAccessMode,
  nodeTable,
  page,
  pageMeta,
  renderCurrentContent,
});
const { renderTasksPage, setupTasksPage } = createTasksPageModule({
  appState,
  documentRef: document,
  escapeHtml,
  fetchImpl: authFetch,
  formatDateTime,
  formatDuration,
  formatRelativeTime,
  formatTaskRound,
  getCollectionHealth,
  getNodeDisplayName,
  getTaskDisplayTitle,
  getTaskSummary,
  isUnauthorizedError,
  nodeDetailHref,
  page,
  probeReasonLabel,
  probeStageLabel,
  refreshRuntimeData,
  renderCurrentContent,
  resolveDurationMs,
  resolveTaskNode,
  statusClassName,
  statusText,
  taskStatusClassName,
  taskStatusText,
  windowRef: window,
});
const { renderMetricsPage, setupMetricsPage } = createMetricsPageModule({
  appState,
  collectNodeMetrics,
  documentRef: document,
  escapeHtml,
  formatRelativeTime,
  getCollectionHealth,
  getNodeDisplayName,
  nodeDetailHref,
  page,
  refreshMetrics,
  renderCurrentContent,
  statusClassName,
  statusText,
  windowRef: window,
});
const { renderProvidersPage, setupProvidersPage } = createProvidersPageModule({
  appState,
  createProvider,
  deleteProvider,
  documentRef: document,
  escapeHtml,
  formatRelativeTime,
  page,
  refreshRuntimeData,
  renderCurrentContent,
  statusClassName,
  statusText,
  updateProvider,
  windowRef: window,
});
const { renderAccessUsersPage, setupAccessUsersPage } = createAccessUsersPageModule({
  appState,
  createAccessUser,
  deleteAccessUser,
  documentRef: document,
  escapeHtml,
  formatDate,
  formatRelativeTime,
  getAccessUserShare,
  regenerateAccessUserShareToken,
  page,
  refreshRuntimeData,
  renderCurrentContent,
  statusClassName,
  statusText,
  updateAccessUser,
  windowRef: window,
});
const { renderSystemUsersPage, setupSystemUsersPage } = createSystemUsersPageModule({
  appState,
  applySystemUsers,
  createSystemUser,
  deleteSystemUser,
  documentRef: document,
  escapeHtml,
  formatDateTime,
  formatRelativeTime,
  page,
  refreshRuntimeData,
  renderCurrentContent,
  statusClassName,
  statusText,
  updateSystemUser,
  windowRef: window,
});
const { renderSettingsPage, setupSettingsPage } = createSettingsPageModule({
  appState,
  documentRef: document,
  escapeHtml,
  getOperatorDisplayName,
  platformSshStatusLabel,
  setThemePreference,
  windowRef: window,
});
const { renderSystemTemplatesPage, setupSystemTemplatesPage } = createSystemTemplatesPageModule({
  appState,
  applySystemTemplate,
  createSystemTemplate,
  deleteSystemTemplate,
  documentRef: document,
  escapeHtml,
  formatDateTime,
  formatRelativeTime,
  page,
  refreshRuntimeData,
  renderCurrentContent,
  statusClassName,
  statusText,
  updateSystemTemplate,
  windowRef: window,
});
const { renderProxyProfilesPage, setupProxyProfilesPage } = createProxyProfilesPageModule({
  appState,
  createProxyProfile,
  deleteProxyProfile,
  documentRef: document,
  escapeHtml,
  formatDate,
  formatRelativeTime,
  page,
  refreshRuntimeData,
  renderCurrentContent,
  statusClassName,
  statusText,
  updateProxyProfile,
  windowRef: window,
});
const { renderReleasesPage, setupReleasesPage } = createReleasesPageModule({
  appState,
  createConfigRelease,
  createNodeGroup,
  deleteNodeGroup,
  documentRef: document,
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
  windowRef: window,
});
const overviewRenderer = createOverviewPageRenderer({
  daysUntil,
  escapeHtml,
  formatNodeConfiguration,
  formatPlatformSshBootstrapState,
  formatRelativeTime,
  getCountryStats,
  getEffectiveTokenStatus,
  getNodeDisplayName,
  getProbeSchedulerState,
  getPlatformSshKeyState,
  getCostSummary: () => appState.costs.summary,
  getPlatformBaseUrl,
  getTasks: () => appState.tasks,
  getTokens: () => appState.tokens,
  maskTokenValue,
  nodeDetailHref,
  nodeShellHref,
  nodeTable,
  platformSshStatusLabel,
  renderCountryDistribution,
  statusText,
  windowRef: window,
});
overviewRenderer.setNodesProvider(() => appState.nodes);
const cockpitEngine = createOverviewCockpitEngine({
  documentRef: document,
  windowRef: window,
  slotsProvider: () => overviewRenderer.renderCockpitSlots(),
  eventsHealthSink: (ok) => overviewRenderer.setCockpitEventsHealth(ok),
  beforeManualRefresh: () => overviewRenderer.resetCockpitFreeze(),
});
let nodeShellRuntime = null;
const {
  getNodeOperations,
  getNodeTerminalPresetCommand,
  renderNodeTerminalSection,
  renderTerminalPage,
  setupTerminalPage,
} = createTerminalPageModule({
  appState,
  escapeHtml,
  fetchImpl: authFetch,
  formatAccessMode,
  formatDateTime,
  formatDuration,
  formatExitCode,
  formatNodeSshPort,
  formatOperationMode,
  formatRelativeTime,
  formatRouteSummary,
  getAccessMode,
  getCollectionHealth,
  getNodeDisplayName,
  getRelayDisplayName,
  nodeShellScreenContent: (...args) => nodeShellRuntime?.nodeShellScreenContent(...args) || "",
  nodeShellWritable: (...args) => nodeShellRuntime?.nodeShellWritable(...args) || false,
  normalizeOperationOutput,
  page,
  refreshOperations,
  renderCurrentContent,
  resolveDurationMs,
  resolveRelayNode,
  resolveTransportLabel,
  setOperations,
  shellStatusClassName,
  shellStatusText,
  statusClassName,
  statusText,
  summarizeOperationExitCode,
  summarizeOperationTransport,
  windowRef: window,
});
nodeShellRuntime = createNodeShellRuntimeModule({
  appState,
  documentRef: document,
  escapeHtml,
  fetchImpl: authFetch,
  formatRelativeTime,
  getCurrentNode,
  getNodeDisplayName,
  getNodeTerminalPresetCommand,
  getNodeShellAutoLaunchHandled: () => nodeShellAutoLaunchHandled,
  navigatorRef: navigator,
  page,
  renderCurrentContent,
  setNodeShellAutoLaunchHandled: (value) => {
    nodeShellAutoLaunchHandled = value;
  },
  shellStatusClassName,
  shellStatusText,
  windowRef: window,
});
const { nodeShellScreenContent, nodeShellWritable, setupNodeTerminal } = nodeShellRuntime;
const { renderNodeShellEntry, renderNodeShellPage } = createNodeShellPageModule({
  appState,
  escapeHtml,
  formatAccessMode,
  formatManagementAccessMode,
  formatNodeConfiguration,
  formatNodeSshPort,
  formatRelativeTime,
  getAccessMode,
  getCurrentNode,
  getNodeDisplayName,
  getNodeOperations,
  nodeDetailHref,
  nodeShellHref,
  renderNodeTerminalSection,
  shellStatusClassName,
  shellStatusText,
});
const { renderNodeDetail } = createNodeDetailPageRenderer({
  appState,
  buildNodeRecommendations,
  daysUntil,
  escapeHtml,
  formatAccessMode,
  formatDate,
  formatManagementAccessMode,
  formatNodeConfiguration,
  formatNodeIpOwnershipSummary,
  formatNodeSshPort,
  formatProbeCapability,
  formatProbeLatencyBreakdown,
  formatProbeLongSummary,
  formatProbeStageCompact,
  formatProbeSummary,
  formatProbeType,
  formatRelativeTime,
  formatRenewal,
  formatRouteSummary,
  formatTaskRound,
  formatTraffic,
  getAccessMode,
  getCurrentNode,
  getNodeCostSnapshot: (nodeId) =>
    appState.costs.nodes.find((item) => item.node_id === nodeId) || null,
  getDiagnostics: () => appState.diagnostics,
  getDiagnosticsForNode,
  getNodeDisplayName,
  getOperations: () => appState.operations,
  getPrimaryPublicIpRecord,
  getProbes: () => appState.probes,
  getProbesForNode,
  getPublicIpRecords,
  getRelayDisplayName,
  getSystemTemplateReleases: () => appState.systemTemplateReleases,
  getTaskDisplayTitle,
  getTasks: () => appState.tasks,
  getTaskSummary,
  getTasksForNode,
  nodeShellHref,
  renderNodeShellEntry,
  resolveRelayNode,
  sortDiagnostics,
  sortProbes,
  sortTasks,
  statusClassName,
  statusText,
});

const navGroups = [
  {
    label: "节点运维",
    items: [
      { key: "overview", label: "总览", href: "/", icon: "gauge" },
      { key: "nodes", label: "节点清单", href: "/nodes.html", icon: "server" },
      { key: "terminal", label: "运维终端", href: "/terminal.html", icon: "terminal" },
      { key: "tasks", label: "任务中心", href: "/tasks.html", icon: "tasks" },
      { key: "metrics", label: "节点监控", href: "/metrics.html", icon: "pulse" },
    ],
  },
  {
    label: "配置发布",
    items: [
      { key: "tokens", label: "注册令牌", href: "/tokens.html", icon: "key" },
      { key: "access-users", label: "接入用户", href: "/access-users.html", icon: "users" },
      { key: "proxy-profiles", label: "协议模板", href: "/proxy-profiles.html", icon: "sliders" },
      { key: "releases", label: "发布中心", href: "/releases.html", icon: "send" },
    ],
  },
  {
    label: "系统管理",
    items: [
      { key: "system-users", label: "节点账号", href: "/system-users.html", icon: "user" },
      { key: "system-templates", label: "系统模板", href: "/system-templates.html", icon: "layers" },
      { key: "routes", label: "中转拓扑", href: "/routes.html", icon: "network" },
      { key: "providers", label: "云厂商", href: "/providers.html", icon: "cloud" },
    ],
  },
  {
    label: "",
    footer: true,
    items: [
      { key: "settings", label: "设置", href: "/settings.html", icon: "settings" },
    ],
  },
];
const { shellTemplate } = createShellTemplateModule({
  assetModalTemplate,
  enrollModalTemplate,
  escapeHtml,
  getPlatformBaseUrl,
  manualModalTemplate,
  navGroups,
  platformSshStatusLabel,
  renderBootstrapCommandPair,
  shouldShowBootstrapHero,
  shouldShowProvisioningChips,
  tokenModalTemplate,
});

registerRuntimeStoreHooks({
  onBootstrapStateChange: () => refreshBootstrapCommandDom(),
});

const { setupNodeDeleteActions, setupNodeDetailActions } = createNodeDetailActionsModule({
  appState,
  documentRef: document,
  fetchImpl: authFetch,
  getCurrentNode,
  getDiagnosticsForNode,
  getNodeDisplayName,
  getNodeShellAutoLaunchHandled: () => nodeShellAutoLaunchHandled,
  nodeShellHref,
  page,
  refreshRuntimeData,
  runNodeDiagnostic,
  renderCurrentContent,
  setNodeShellAutoLaunchHandled: (value) => {
    nodeShellAutoLaunchHandled = value;
  },
  setDiagnostics,
  setOperations,
  setProbes,
  sortDiagnostics,
  statusText,
  upsertDiagnostic,
  upsertNode,
  upsertTask,
  windowRef: window,
});

pageRenderRuntime = createPageRenderRuntime({
  appState,
  documentRef: document,
  fetchImpl: authFetch,
  hydrateRuntimeStore,
  page,
  pageMeta,
  refreshBootstrapCommandDom,
  refreshMetrics,
  renderAccessUsersPage,
  renderMetricsPage,
  renderNodeDetail,
  renderNodeShellPage,
  renderNodesPage,
  renderOverview: overviewRenderer.renderOverview,
  renderProvidersPage,
  renderProxyProfilesPage,
  renderReleasesPage,
  renderRoutesPage,
  renderSettingsPage,
  renderSystemTemplatesPage,
  renderSystemUsersPage,
  renderTasksPage,
  renderTerminalPage,
  renderTokensPage,
  refreshOverview:
    page === "overview" ? (button) => cockpitEngine.manualRefresh(button) : null,
  setupAccessUsersPage,
  setupAssetModal,
  setupManualModal,
  setupMetricsPage,
  setupModal,
  setupNodeDeleteActions,
  setupNodeDetailActions,
  setupNodeTerminal,
  setupHoverPanels,
  setupNodesFilters,
  setupPlatformKeyActions,
  setupProvidersPage,
  setupProxyProfilesPage,
  setupReleasesPage,
  setupRoutesPage,
  setupSettingsPage,
  setupSystemTemplatesPage,
  setupSystemUsersPage,
  setupTasksPage,
  setupTerminalPage,
  setupTokenModal,
  setupTokensPage,
  shellTemplate,
});

function syncOperatorSessionChrome(session) {
  const sessionPill = document.getElementById("operator-session-pill");
  const sessionLabel = document.getElementById("operator-session-label");
  const logoutButton = document.getElementById("operator-logout-button");

  if (sessionPill) {
    if (session?.authenticated) {
      sessionPill.dataset.authState = "authenticated";
    } else if (session?.reason === "error" || session?.reason === "network_error") {
      sessionPill.dataset.authState = "disabled";
    } else {
      sessionPill.dataset.authState = session?.enabled ? "guest" : "disabled";
    }
  }

  if (sessionLabel) {
    if (session?.authenticated) {
      sessionLabel.textContent = getOperatorDisplayName(session);
    } else if (session?.reason === "error" || session?.reason === "network_error") {
      sessionLabel.textContent = "鉴权异常";
    } else if (session?.enabled) {
      sessionLabel.textContent = "未登录";
    } else {
      sessionLabel.textContent = "未启用鉴权";
    }
  }

  if (logoutButton) {
    logoutButton.hidden = !session?.authenticated;
  }
}

function setupLogoutAction() {
  const logoutButton = document.getElementById("operator-logout-button");
  if (!logoutButton || logoutButton.dataset.bound === "true") {
    return;
  }

  logoutButton.dataset.bound = "true";
  logoutButton.addEventListener("click", async () => {
    logoutButton.disabled = true;
    logoutButton.textContent = "退出中...";

    try {
      await logoutOperator();
    } catch (error) {
      console.error("logout failed", error);
    }

    window.location.assign(buildLoginUrl("/", window));
  });
}

function setupMobileNavigation() {
  const sidebar = document.querySelector(".sidebar");
  const toggle = document.getElementById("mobile-nav-toggle");
  if (!sidebar || !toggle || toggle.dataset.bound === "true") {
    return;
  }

  toggle.dataset.bound = "true";
  const setOpen = (open) => {
    sidebar.classList.toggle("mobile-nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "收起" : "菜单";
  };
  toggle.addEventListener("click", () => {
    setOpen(!sidebar.classList.contains("mobile-nav-open"));
  });
  // 抽屉键盘/外点关闭（对齐主题菜单的可达性基线）
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar.classList.contains("mobile-nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (sidebar.classList.contains("mobile-nav-open") && !sidebar.contains(event.target)) {
      setOpen(false);
    }
  });
}

async function startApp() {
  const session = window.__AIRPORT_OPERATOR_SESSION__
    || await requireOperatorSession({ windowRef: window });
  delete window.__AIRPORT_OPERATOR_SESSION__;
  if (session === null) {
    return;
  }

  appState.operatorSession = session;

  try {
    await renderPage();
    setupThemePreferenceControls();
    syncOperatorSessionChrome(session);
    setupLogoutAction();
    setupMobileNavigation();
    if (page === "overview") {
      cockpitEngine.start();
    }
  } catch (error) {
    if (error?.status === 401 || error?.code === "UNAUTHORIZED") {
      return;
    }
    console.error("render page failed", error);
  }
}

startApp();
