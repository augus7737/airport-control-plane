import {
  formatLocationDisplay,
  normalizeLocationValue,
} from "../shared/location-suggestions.js";

export function createNodesPageModule(dependencies) {
  const {
    appState,
    daysUntil,
    documentRef,
    getAccessMode,
    nodeTable,
    page,
    pageMeta,
    renderCurrentContent,
  } = dependencies;

  function applyNodeFilters(nodes) {
    return nodes.filter((node) => {
      const query = appState.filters.query.trim().toLowerCase();
      const provider = node.labels?.provider || "";
      const region = normalizeLocationValue(node.labels?.region, { scope: "region" }) || "";
      const hostname = node.facts?.hostname || "";
      const ip = [
        node.facts?.public_ipv4 || "",
        node.facts?.public_ipv6 || "",
        node.facts?.private_ipv4 || "",
      ]
        .filter(Boolean)
        .join(" ");
      const source = node.source || "bootstrap";
      const renew = node.commercial?.auto_renew === true ? "auto" : "manual";
      const expiryDays = daysUntil(node.commercial?.expires_at);
      const accessMode = getAccessMode(node);
      const status = String(node.status || "new").toLowerCase();

      // 会审 P0：排障主路径——状态维度此前在台账里不可筛
      if (appState.filters.status && appState.filters.status !== "all" && status !== appState.filters.status) {
        return false;
      }

      if (query) {
        const haystack = [
          hostname,
          ip,
          provider,
          region,
          formatLocationDisplay(region, { scope: "region", style: "full" }),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      if (appState.filters.provider && provider !== appState.filters.provider) {
        return false;
      }

      if (appState.filters.region && region !== appState.filters.region) {
        return false;
      }

      if (appState.filters.source !== "all" && source !== appState.filters.source) {
        return false;
      }

      if (appState.filters.accessMode !== "all" && accessMode !== appState.filters.accessMode) {
        return false;
      }

      if (appState.filters.renewal !== "all" && renew !== appState.filters.renewal) {
        return false;
      }

      if (appState.filters.expiry === "7") {
        return expiryDays != null && expiryDays <= 7 && expiryDays >= 0;
      }

      if (appState.filters.expiry === "30") {
        return expiryDays != null && expiryDays <= 30 && expiryDays >= 0;
      }

      if (appState.filters.expiry === "expired") {
        return expiryDays != null && expiryDays < 0;
      }

      return true;
    });
  }

  function renderNodesPage(nodes) {
    const providers = [...new Set(nodes.map((node) => node.labels?.provider).filter(Boolean))];
    const regions = [
      ...new Set(
        nodes
          .map((node) => normalizeLocationValue(node.labels?.region, { scope: "region" }))
          .filter(Boolean),
      ),
    ];
    const filteredNodes = applyNodeFilters(nodes);
    const expiringSoon = filteredNodes.filter((node) => {
      const days = daysUntil(node.commercial?.expires_at);
      return days != null && days >= 0 && days <= 7;
    }).length;
    const relayCount = filteredNodes.filter((node) => getAccessMode(node) === "relay").length;
    const directCount = filteredNodes.filter((node) => getAccessMode(node) !== "relay").length;
    const expiredCount = filteredNodes.filter((node) => {
      const days = daysUntil(node.commercial?.expires_at);
      return days != null && days < 0;
    }).length;

    return `
      <section class="panel nodes-filter-panel fade-up">
        <div class="panel-body">
          <div class="panel-title">
            <h3>节点筛选</h3>
            <div class="provider-pill">共 ${filteredNodes.length} 台</div>
          </div>
          <div class="form-grid nodes-filter-grid">
            <div class="field">
              <label for="filter-query">搜索节点</label>
              <input id="filter-query" value="${appState.filters.query}" placeholder="节点名 / IP / 厂商" />
            </div>
            <div class="field">
              <label for="filter-status">状态</label>
              <select id="filter-status">
                <option value="all"${appState.filters.status === "all" ? " selected" : ""}>全部状态</option>
                <option value="active"${appState.filters.status === "active" ? " selected" : ""}>可用</option>
                <option value="new"${appState.filters.status === "new" ? " selected" : ""}>初始化</option>
                <option value="degraded"${appState.filters.status === "degraded" ? " selected" : ""}>降级</option>
                <option value="failed"${appState.filters.status === "failed" ? " selected" : ""}>失败</option>
              </select>
            </div>
            <div class="field">
              <label for="filter-expiry">到期</label>
              <select id="filter-expiry">
                <option value="all"${appState.filters.expiry === "all" ? " selected" : ""}>全部</option>
                <option value="7"${appState.filters.expiry === "7" ? " selected" : ""}>7 天内到期</option>
                <option value="30"${appState.filters.expiry === "30" ? " selected" : ""}>30 天内到期</option>
                <option value="expired"${appState.filters.expiry === "expired" ? " selected" : ""}>已过期</option>
              </select>
            </div>
            <details class="nodes-filter-more" id="filter-more"${appState.filters._moreOpen ? " open" : ""}>
              <summary>更多筛选<span id="filter-more-count"></span></summary>
              <div class="nodes-filter-more-grid">
                <div class="field">
                  <label for="filter-source">纳管来源</label>
                  <select id="filter-source">
                    <option value="all"${appState.filters.source === "all" ? " selected" : ""}>全部</option>
                    <option value="bootstrap"${appState.filters.source === "bootstrap" ? " selected" : ""}>自动注册</option>
                    <option value="manual"${appState.filters.source === "manual" ? " selected" : ""}>手工录入</option>
                  </select>
                </div>
                <div class="field">
                  <label for="filter-provider">云厂商</label>
                  <select id="filter-provider">
                    <option value="">全部</option>
                    ${providers.map((provider) => `<option value="${provider}"${appState.filters.provider === provider ? " selected" : ""}>${provider}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="filter-region">国家</label>
                  <select id="filter-region">
                    <option value="">全部</option>
                    ${regions
                      .map(
                        (region) => `
                          <option value="${region}"${appState.filters.region === region ? " selected" : ""}>
                            ${formatLocationDisplay(region, { scope: "region", style: "compact" })}
                          </option>
                        `,
                      )
                      .join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="filter-renewal">续费方式</label>
                  <select id="filter-renewal">
                    <option value="all"${appState.filters.renewal === "all" ? " selected" : ""}>全部</option>
                    <option value="auto"${appState.filters.renewal === "auto" ? " selected" : ""}>自动续费</option>
                    <option value="manual"${appState.filters.renewal === "manual" ? " selected" : ""}>手动续费</option>
                  </select>
                </div>
                <div class="field">
                  <label for="filter-access-mode">接入方式</label>
                  <select id="filter-access-mode">
                    <option value="all"${appState.filters.accessMode === "all" ? " selected" : ""}>全部</option>
                    <option value="direct"${appState.filters.accessMode === "direct" ? " selected" : ""}>直连</option>
                    <option value="relay"${appState.filters.accessMode === "relay" ? " selected" : ""}>经中转</option>
                  </select>
                </div>
              </div>
            </details>
          </div>
          <div class="chips nodes-filter-summary">
            <div class="pill"><span>7 天内到期</span><strong>${expiringSoon} 台</strong></div>
            <div class="pill"><span>已过期</span><strong>${expiredCount} 台</strong></div>
            <div class="pill"><span>直连</span><strong>${directCount} 台</strong></div>
            <div class="pill"><span>中转</span><strong>${relayCount} 台</strong></div>
            <button class="button ghost" type="button" id="reset-filters">清空筛选</button>
          </div>
        </div>
      </section>
      <section class="panel nodes-table-panel fade-up">
        <div class="panel-body">
          ${
            filteredNodes.length > 0
              ? nodeTable(filteredNodes, { variant: "ledger", allowDelete: true })
              : `<div class="empty">${
                  nodes.length > 0
                    ? "当前筛选条件下没有匹配节点，试试清空筛选条件。"
                    : "当前还没有节点，先执行纳管命令把第一台机器接入平台。"
                }</div>`
          }
        </div>
      </section>
    `;
  }

  function setupNodesFilters() {
    if (page !== "nodes") {
      return;
    }

    const bindings = [
      ["filter-query", "query"],
      ["filter-status", "status"],
      ["filter-provider", "provider"],
      ["filter-region", "region"],
      ["filter-renewal", "renewal"],
      ["filter-expiry", "expiry"],
      ["filter-source", "source"],
      ["filter-access-mode", "accessMode"],
    ];

    // 「更多筛选」收纳后，被藏起来的生效条件要在入口上可见
    const syncFilterMoreCount = () => {
      const badge = documentRef.getElementById("filter-more-count");
      if (!badge) return;
      const f = appState.filters;
      const hiddenActive =
        (f.source && f.source !== "all" ? 1 : 0) +
        (f.provider ? 1 : 0) +
        (f.region ? 1 : 0) +
        (f.renewal && f.renewal !== "all" ? 1 : 0) +
        (f.accessMode && f.accessMode !== "all" ? 1 : 0);
      badge.textContent = hiddenActive > 0 ? ` · ${hiddenActive}` : "";
    };
    syncFilterMoreCount();
    documentRef.getElementById("filter-more")?.addEventListener("toggle", (event) => {
      appState.filters._moreOpen = event.currentTarget.open;
    });

    for (const [id, key] of bindings) {
      const element = documentRef.getElementById(id);
      if (!element) continue;
      const eventName = id === "filter-query" ? "input" : "change";
      element.addEventListener(eventName, (event) => {
        appState.filters[key] = event.currentTarget.value;
        if (id === "filter-query") {
          const cursor = event.currentTarget.selectionStart ?? appState.filters.query.length;
          appState.filters.queryCursor = cursor;
          clearTimeout(appState.filters._queryTimer);
          appState.filters._queryTimer = setTimeout(() => {
            renderCurrentContent();
            const nextInput = documentRef.getElementById("filter-query");
            if (nextInput) {
              nextInput.focus();
              const restoreAt = Math.min(appState.filters.queryCursor ?? nextInput.value.length, nextInput.value.length);
              nextInput.setSelectionRange(restoreAt, restoreAt);
            }
          }, 260);
          return;
        }
        renderCurrentContent();
      });
    }

    documentRef.getElementById("reset-filters")?.addEventListener("click", () => {
      clearTimeout(appState.filters._queryTimer);
      appState.filters = {
        query: "",
        status: "all",
        provider: "",
        region: "",
        renewal: "all",
        expiry: "all",
        source: "all",
        accessMode: "all",
        queryCursor: 0,
        _moreOpen: false,
      };
      renderCurrentContent();
    });
  }

  return {
    applyNodeFilters,
    renderNodesPage,
    setupNodesFilters,
  };
}
