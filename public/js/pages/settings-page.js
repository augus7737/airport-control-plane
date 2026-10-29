export function createSettingsPageModule({
  appState,
  documentRef,
  escapeHtml,
  getOperatorDisplayName,
  platformSshStatusLabel,
  setThemePreference,
  windowRef,
}) {
  function yesNo(value, yes = "已启用", no = "未启用") {
    return value ? yes : no;
  }

  function renderSettingsPage() {
    const session = appState.operatorSession || {};
    const platform = appState.platform || {};
    const sshKey = platform.ssh_key || {};
    const scheduler = platform.probe_scheduler || {};
    const distribution = platform.sing_box_distribution || {};
    const operatorName = getOperatorDisplayName(session);
    const authLabel = session.authenticated
      ? "已登录"
      : session.enabled === false
        ? "未启用鉴权"
        : "会话异常";

    return `
      <section class="metrics-grid settings-metrics fade-up" aria-label="平台设置概览">
        <article class="panel"><div class="panel-body"><div class="stat-label">当前管理员</div><div class="stat-value">${escapeHtml(operatorName)}</div><div class="stat-foot">控制面网页登录身份</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">鉴权状态</div><div class="stat-value">${escapeHtml(authLabel)}</div><div class="stat-foot">账号由服务器环境变量管理</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">平台 SSH</div><div class="stat-value">${escapeHtml(platformSshStatusLabel())}</div><div class="stat-foot">用于节点纳管与远程运维</div></div></article>
        <article class="panel"><div class="panel-body"><div class="stat-label">自动巡检</div><div class="stat-value">${escapeHtml(yesNo(scheduler.enabled, "已启用", "未启用"))}</div><div class="stat-foot">${escapeHtml(scheduler.running ? "调度器正在运行" : "调度器当前未运行")}</div></div></article>
      </section>

      <section class="settings-grid fade-up">
        <div class="settings-column">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title">
                <div><h3>控制面账号</h3><p>这里管理网页登录身份；节点里的 Linux/SSH 账号请到“节点账号”。</p></div>
                <a class="button" href="/system-users.html">前往节点账号</a>
              </div>
              <div class="settings-list">
                <div class="settings-row"><div class="settings-row-label">当前管理员</div><div class="settings-row-value"><strong>${escapeHtml(operatorName)}</strong>当前控制面仅支持服务器配置的管理员身份。</div></div>
                <div class="settings-row"><div class="settings-row-label">登录鉴权</div><div class="settings-row-value"><strong>${escapeHtml(authLabel)}</strong>登录账号、密码和会话策略由服务端环境配置管理。</div></div>
                <div class="settings-row"><div class="settings-row-label">多管理员</div><div class="settings-row-value"><strong>暂未支持</strong>当前没有可在网页内新增后台管理员的接口。</div></div>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>访问地址</h3><p>用于确认当前控制面地址和节点纳管入口。</p></div></div>
              <div class="settings-list">
                <div class="settings-row"><div class="settings-row-label">当前访问地址</div><div class="settings-row-value mono">${escapeHtml(platform.request_origin || windowRef.location.origin)}</div></div>
                <div class="settings-row"><div class="settings-row-label">节点纳管地址</div><div class="settings-row-value mono">${escapeHtml(platform.bootstrap_base_url || "未配置")}</div></div>
                <div class="settings-row"><div class="settings-row-label">局域网地址</div><div class="settings-row-value mono">${escapeHtml(platform.detected_lan_base_url || platform.detected_lan_ipv4 || "未检测到")}</div></div>
              </div>
            </div>
          </article>
        </div>

        <div class="settings-column">
          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>网页外观</h3><p>主题偏好保存在当前浏览器，不影响其他管理员。</p></div></div>
              <div class="settings-theme-options" role="radiogroup" aria-label="网页主题">
                <button class="button settings-theme-option" type="button" role="radio" aria-checked="false" data-theme-preference-option="light">浅色</button>
                <button class="button settings-theme-option" type="button" role="radio" aria-checked="false" data-theme-preference-option="dark">深色</button>
                <button class="button settings-theme-option" type="button" role="radio" aria-checked="false" data-theme-preference-option="system">跟随系统</button>
              </div>
            </div>
          </article>

          <article class="panel">
            <div class="panel-body">
              <div class="panel-title"><div><h3>平台能力</h3><p>运行时能力只读展示，修改仍由服务器配置完成。</p></div></div>
              <div class="settings-list">
                <div class="settings-row"><div class="settings-row-label">SSH 密钥</div><div class="settings-row-value"><strong>${escapeHtml(platformSshStatusLabel())}</strong>${escapeHtml(sshKey.note || "用于节点纳管与运维连接。")}</div></div>
                <div class="settings-row"><div class="settings-row-label">安装包分发</div><div class="settings-row-value"><strong>${escapeHtml(yesNo(distribution.enabled))}</strong>${escapeHtml(distribution.mode ? `模式：${distribution.mode}` : "当前未配置分发模式。")}</div></div>
                <div class="settings-row"><div class="settings-row-label">自动巡检</div><div class="settings-row-value"><strong>${escapeHtml(yesNo(scheduler.enabled))}</strong>${escapeHtml(scheduler.interval_ms ? `间隔 ${Math.round(scheduler.interval_ms / 60000)} 分钟` : "当前未配置巡检间隔。")}</div></div>
              </div>
              <p class="settings-note">这些项目目前没有网页写入接口，因此不会显示容易误导的开关或保存按钮。</p>
            </div>
          </article>
        </div>
      </section>
    `;
  }

  function setupSettingsPage() {
    documentRef.querySelectorAll(".settings-theme-option").forEach((button) => {
      button.addEventListener("click", () => {
        setThemePreference(button.dataset.themePreferenceOption, { documentRef, windowRef });
      });
    });
  }

  return { renderSettingsPage, setupSettingsPage };
}
