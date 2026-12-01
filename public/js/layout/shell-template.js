export function createShellTemplateModule(dependencies) {
  const {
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
  } = dependencies;

  // SF 风格描边图标（design-apple §6：stroke 1.7、圆角线帽），按 navGroups 的 icon 字段取用。
  const NAV_ICONS = {
    gauge: [
      "M4.8 17.8a8.4 8.4 0 1 1 14.4 0",
      "M12 13.2l3.4-4",
      "M10.8 13.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0",
    ],
    server: [
      "M5.5 5.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
      "M5.5 13.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z",
      "M8 8h.01",
      "M8 16h.01",
    ],
    terminal: [
      "M5 5.5h14a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z",
      "m7.5 10 2.5 2.5-2.5 2.5",
      "M13 15h4",
    ],
    tasks: [
      "M3.5 7h2.2l1.6-2.4L9.7 7",
      "M13 6h7.5",
      "M3.5 13h2.2l1.6-2.4L9.7 13",
      "M13 12h7.5",
      "M3.5 19h2.2l1.6-2.4L9.7 19",
      "M13 18h7.5",
    ],
    pulse: ["M3 12.5h3.5L9 6l3.5 12L15 9.5l1.5 3H21"],
    key: [
      "M11.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0",
      "M10.6 10.6 19.8 19.8",
      "M14.8 19.8 19.8 14.8",
    ],
    users: [
      "M8.8 4.6a3.3 3.3 0 1 1 0 6.6a3.3 3.3 0 1 1 0-6.6",
      "M2.8 19.2a6 6 0 0 1 12 0",
      "M15.8 5.6a3.3 3.3 0 0 1 0 4.6",
      "M17.6 19.2a6 6 0 0 0-2.2-4.4",
    ],
    sliders: [
      "M4.5 7.5h15",
      "M14 5v5",
      "M4.5 12.5h15",
      "M9 10v5",
      "M4.5 17.5h15",
      "M17 15v5",
    ],
    send: [
      "M20.5 3.5 3.9 10.1a.6.6 0 0 0 .05 1.12l6.5 2.3 2.3 6.5a.6.6 0 0 0 1.12.05z",
      "M10.45 13.55 20.5 3.5",
    ],
    user: [
      "M15.6 8a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0",
      "M4.8 20a7.2 7.2 0 0 1 14.4 0",
    ],
    layers: [
      "m12 3.8 8.4 4.1-8.4 4.1-8.4-4.1z",
      "m3.6 12 8.4 4.1 8.4-4.1",
      "m3.6 16.1 8.4 4.1 8.4-4.1",
    ],
    network: [
      "M8.6 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0",
      "M20.2 6.8a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0",
      "M14.4 17.2a2.4 2.4 0 1 1-4.8 0a2.4 2.4 0 1 1 4.8 0",
      "M7.4 9.4 10.8 15",
      "M16.6 9.4 13.2 15",
      "M9.2 6.8h6.2",
    ],
    cloud: [
      "M6.8 18.6a4.6 4.6 0 1 1 .9-9.1",
      "M7.7 9.5a6.1 6.1 0 0 1 11.8 1.9",
      "M19.5 11.4a3.6 3.6 0 0 1-.9 7.2",
      "M6.8 18.6h11.8",
    ],
    settings: [
      "M12 8.8a3.2 3.2 0 1 1 0 6.4a3.2 3.2 0 1 1 0-6.4",
      "M19.4 13.5a7.9 7.9 0 0 0 0-3l2-1.5-2-3.4-2.5 1a8 8 0 0 0-2.6-1.5L14 2.4h-4l-.4 2.7A8 8 0 0 0 7 6.6l-2.5-1-2 3.4 2 1.5a7.9 7.9 0 0 0 0 3l-2 1.5 2 3.4 2.5-1a8 8 0 0 0 2.6 1.5l.4 2.7h4l.4-2.7a8 8 0 0 0 2.6-1.5l2.5 1 2-3.4z",
    ],
  };

  function renderNavIcon(name) {
    const paths = NAV_ICONS[name];
    if (!paths) {
      return "";
    }
    return `<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths
      .map((d) => `<path d="${d}"/>`)
      .join("")}</svg>`;
  }

  function renderNavGroups(activeKey, groups = navGroups) {
    return groups
      .map(
        (group) => `
        <div class="nav-group ${group.footer ? "nav-group-footer" : ""}">
          ${group.label ? `<div class="nav-label">${group.label}</div>` : ""}
          <div class="nav-list">
            ${group.items
              .map(
                (item) => `
                <a class="nav-item ${item.key === activeKey ? "active" : ""}" href="${item.href}">
                  ${renderNavIcon(item.icon)}
                  <span class="nav-text">${item.label}</span>
                  <span>${item.key === "nodes" ? '<span id="nav-node-count">0</span>' : ""}</span>
                </a>
              `,
              )
              .join("")}
          </div>
        </div>
      `,
      )
      .join("");
  }

  function shellTemplate(meta, activeKey) {
    const navHtml = renderNavGroups(activeKey, navGroups.filter((group) => !group.footer));
    const footerNavHtml = renderNavGroups(activeKey, navGroups.filter((group) => group.footer));

    const actionsHtml = meta.actions
      .map((action) => {
        const cls = action.kind === "primary" ? "button primary" : "button";
        const attrs = action.id ? ` id="${action.id}"` : "";
        if (action.href) {
          return `<a class="${cls}" href="${action.href}"${attrs}>${action.label}</a>`;
        }
        return `<button class="${cls}"${attrs}>${action.label}</button>`;
      })
      .join("");
    const showBootstrapHero = shouldShowBootstrapHero();
    const showProvisioningChips = shouldShowProvisioningChips();
    // 驾驶舱页（总览）顶栏不挂任何状态芯片（BI2/BV12）：状态带是唯一真相源，
    // 同屏两套「在线」证据打架时驾驶舱可信度直接崩。#service-state/#data-updated-at
    // 两个 id 由 strip 槽位承接，探活/盖章逻辑零改动复用。
    const topbarLeftChips =
      activeKey === "overview"
        ? []
        : [
            // 壳层税（2026-12-01 会审 P0-2）：删「环境：本地控制面」——静态装饰、
            // 无数据源也不变，是顶栏折两行的主要宽度贡献者。
            '<div class="chip"><span>控制面</span><strong id="service-state">在线</strong></div>',
            '<div class="chip"><span>更新于</span><strong id="data-updated-at">—</strong></div>',
          ];

    if (showProvisioningChips) {
      topbarLeftChips.push(
        '<div class="chip"><span>注册令牌</span><strong id="current-bootstrap-token">未配置</strong></div>',
      );
      topbarLeftChips.push(
        `<div class="chip"><span>纳管地址</span><strong id="current-bootstrap-base" title="${escapeHtml(getPlatformBaseUrl())}">${escapeHtml(getPlatformBaseUrl())}</strong></div>`,
      );
    }

    // 壳层税（2026-12-01 会审 P0-2）：顶栏芯片 ≤4。
    // 「环境」静态装饰已删；「SSH 密钥」状态撤出顶栏——它是页面无关的全局状态，
    // 驾驶舱火情队列与设置页已承载同一事实，顶栏再挂一份正是同屏三处 SSH 状态的病灶。
    // 更新逻辑对缺失节点已有空守护（provisioning-modals refresh 里 if (sshChip)）。

    return `
    <div class="app">
      <aside class="sidebar fade-up">
        <div class="brand">
          <div class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path
                d="M4 12.5 9.2 6a2.2 2.2 0 0 1 3.44 0l1.2 1.48 1.77-2.2a2.2 2.2 0 0 1 3.43 0L20 6.4v11.1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"
                fill="currentColor"
                opacity=".18"
              />
              <path
                d="m6.6 14.2 3.14-3.9a1.2 1.2 0 0 1 1.87 0l1.85 2.27 2.8-3.48"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.8"
              />
            </svg>
          </div>
          <div>
            <h1>机场控制面</h1>
            <p>基础设施与运维工作台</p>
          </div>
        </div>
        <button
          class="button quiet mobile-nav-toggle"
          id="mobile-nav-toggle"
          type="button"
          aria-controls="sidebar-nav"
          aria-expanded="false"
        >菜单</button>
        <nav class="sidebar-nav" id="sidebar-nav" aria-label="主导航">
          <div class="sidebar-nav-main">${navHtml}</div>
          <div class="sidebar-nav-footer">${footerNavHtml}</div>
        </nav>
      </aside>
      <main class="content">
        <div class="topbar fade-up">
          <div class="topbar-left">${topbarLeftChips.join("")}</div>
          <div class="topbar-actions">
            <div class="topbar-actions-main">${actionsHtml}</div>
            <div class="topbar-auth" id="operator-session-bar">
              <details class="node-row-menu theme-preference-menu" id="theme-preference-menu">
                <summary
                  class="button quiet"
                  id="theme-preference-trigger"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="主题：浅色"
                  title="主题：浅色"
                >
                  <span id="theme-preference-icon" aria-hidden="true">☀</span>
                </summary>
                <div class="node-row-menu-panel" role="menu" aria-label="主题偏好">
                  <button
                    class="node-row-menu-item"
                    type="button"
                    role="menuitemradio"
                    aria-checked="true"
                    data-theme-preference-option="light"
                    title="切换到浅色主题"
                  >✓ 浅色</button>
                  <button
                    class="node-row-menu-item"
                    type="button"
                    role="menuitemradio"
                    aria-checked="false"
                    data-theme-preference-option="dark"
                    title="切换到深色主题"
                  >深色</button>
                  <button
                    class="node-row-menu-item"
                    type="button"
                    role="menuitemradio"
                    aria-checked="false"
                    data-theme-preference-option="system"
                    title="切换到跟随系统主题"
                  >跟随系统</button>
                </div>
              </details>
              <div class="session-indicator" id="operator-session-pill" data-auth-state="pending">
                <span class="session-indicator-dot" aria-hidden="true"></span>
                <span id="operator-session-label">会话校验中</span>
              </div>
              <button class="button quiet" id="operator-logout-button" type="button" hidden>
                退出登录
              </button>
            </div>
          </div>
        </div>
        <div class="page-titlebar fade-up">
          <h2>${meta.title}</h2>
          ${meta.subtitle ? `<p>${meta.subtitle}</p>` : ""}
        </div>
        ${
          showBootstrapHero
            ? `<section class="page-hero fade-up">
          <span class="eyebrow">${meta.title}</span>
          <h2>${meta.title}</h2>
          <p>${meta.subtitle}</p>
          <div class="console">
            <div class="console-head">
              <div class="dots"><span></span><span></span><span></span></div>
              <span>默认纳管步骤</span>
            </div>
            <div id="bootstrap-command">${renderBootstrapCommandPair(null, {
              singleScript: true,
              compact: true,
              mirrorId: "bootstrap-command-mirror",
              prepareId: "bootstrap-command-prepare",
              enrollId: "bootstrap-command-enroll",
            })}</div>
          </div>
        </section>`
            : ""
        }
        <div id="page-content"></div>
      </main>
    </div>
    ${enrollModalTemplate()}
    ${manualModalTemplate()}
    ${assetModalTemplate()}
    ${tokenModalTemplate()}
  `;
  }

  return {
    shellTemplate,
  };
}
