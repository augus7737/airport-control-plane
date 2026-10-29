export function createPageRenderRuntime({
  appState,
  documentRef,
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
  renderOverview,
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
  setupAccessUsersPage,
  setupAssetModal,
  setupManualModal,
  setupMetricsPage,
  setupModal,
  setupNodeDeleteActions,
  setupNodeDetailActions,
  setupNodeTerminal,
  setupNodesFilters,
  setupPlatformKeyActions,
  setupProvidersPage,
  setupProxyProfilesPage,
  setupReleasesPage,
  setupRoutesPage,
  setupSettingsPage,
  setupHoverPanels,
  setupSystemTemplatesPage,
  setupSystemUsersPage,
  setupTasksPage,
  setupTerminalPage,
  setupTokenModal,
  setupTokensPage,
  shellTemplate,
}) {
  // 首帧门控（motion.md M1 / design-apple §5.3）：
  // #page-content 在 hydrate 前带 data-rendered="0"，此时 CSS 允许 .fade-up 播放交错入场；
  // 首次 renderCurrentContent 完成后（等入场窗口走完）翻到 "1"，此后 139 处重渲染
  // 都不再触发入场动画——搜索防抖/轮询不再整页闪跳。
  // 窗口 = --t-slow 400ms + 最大交错延迟 200ms + 余量。
  const FIRST_RENDER_GATE_MS = 700;

  function renderCurrentContent() {
    const navCount = documentRef.getElementById("nav-node-count");
    if (navCount) navCount.textContent = String(appState.nodes.length);

    const pageContent = documentRef.getElementById("page-content");
    if (!pageContent) {
      return;
    }

    if (page === "overview") {
      pageContent.innerHTML = renderOverview(appState.nodes);
    } else if (page === "nodes") {
      pageContent.innerHTML = renderNodesPage(appState.nodes);
    } else if (page === "access-users") {
      pageContent.innerHTML = renderAccessUsersPage();
    } else if (page === "system-users") {
      pageContent.innerHTML = renderSystemUsersPage();
    } else if (page === "system-templates") {
      pageContent.innerHTML = renderSystemTemplatesPage();
    } else if (page === "proxy-profiles") {
      pageContent.innerHTML = renderProxyProfilesPage();
    } else if (page === "releases") {
      pageContent.innerHTML = renderReleasesPage();
    } else if (page === "node-detail") {
      pageContent.innerHTML = renderNodeDetail(appState.nodes);
    } else if (page === "shell") {
      pageContent.innerHTML = renderNodeShellPage(appState.nodes, appState.operations);
    } else if (page === "tasks") {
      pageContent.innerHTML = renderTasksPage();
    } else if (page === "metrics") {
      pageContent.innerHTML = renderMetricsPage();
    } else if (page === "terminal") {
      pageContent.innerHTML = renderTerminalPage(appState.nodes, appState.operations);
    } else if (page === "tokens") {
      pageContent.innerHTML = renderTokensPage();
    } else if (page === "providers") {
      pageContent.innerHTML = renderProvidersPage();
    } else if (page === "routes") {
      pageContent.innerHTML = renderRoutesPage(appState.nodes);
    } else if (page === "settings") {
      pageContent.innerHTML = renderSettingsPage();
    }

    setupNodesFilters();
    setupTerminalPage();
    setupNodeDeleteActions();
    setupNodeDetailActions();
    setupNodeTerminal();
    setupTasksPage();
    setupMetricsPage();
    setupTokensPage();
    setupAccessUsersPage();
    setupSystemUsersPage();
    setupSettingsPage();
    setupSystemTemplatesPage();
    setupProxyProfilesPage();
    setupReleasesPage();
    if (page === "routes") {
      void setupRoutesPage(appState.nodes);
    }
    setupPlatformKeyActions();
    setupProvidersPage();
    setupHoverPanels();
    refreshBootstrapCommandDom();
  }

  async function renderPage() {
    const app = documentRef.getElementById("app");
    if (!app) {
      return;
    }

    const meta = pageMeta[page] || pageMeta.overview;
    app.innerHTML = shellTemplate(meta, page === "node-detail" || page === "shell" ? "nodes" : page);

    const pageContent = documentRef.getElementById("page-content");
    if (pageContent) {
      pageContent.dataset.rendered = "0";
      pageContent.innerHTML = `
        <div class="page-loading" role="status" aria-live="polite">
          <div class="page-loading-spinner" aria-hidden="true"></div>
          <p>正在加载控制台数据…</p>
        </div>
      `;
    }

    await hydrateRuntimeStore();
    if (page === "metrics") {
      // 样本载荷比别的列表页大，只在监控页取，不进全站 hydrate
      await refreshMetrics();
    }
    renderCurrentContent();

    if (pageContent) {
      // 交错入场播完后再关门：窗口内（约 0.7s）用户来不及触发重渲染，
      // 窗口后所有 renderCurrentContent 调用都不再重放 fade-up。
      setTimeout(() => {
        pageContent.dataset.rendered = "1";
      }, FIRST_RENDER_GATE_MS);
    }

    setupModal();
    setupManualModal();
    setupAssetModal();
    setupTokenModal();
  }

  return {
    renderCurrentContent,
    renderPage,
  };
}
