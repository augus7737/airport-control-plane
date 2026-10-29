import { confirmDialog, showToast } from "../components/feedback.js";

export function createNodeShellBindingsModule(dependencies) {
  const {
    appState,
    documentRef = document,
    getNodeDisplayName,
    getNodeShellAutoLaunchHandled = () => false,
    getNodeTerminalPresetCommand,
    navigatorRef = navigator,
    page,
    renderCurrentContent,
    setNodeShellAutoLaunchHandled = () => {},
    windowRef = window,
  } = dependencies;

  function bindNodeShellEvents(options) {
    const {
      clearNodeShellInputState,
      clearNodeShellPolling,
      closeNodeShellSession,
      createNodeShellSession,
      focusNodeShellTerminal,
      loadNodeShellSession,
      node,
      nodeShellScreenContent,
      nodeShellView,
      nodeShellWritable,
      patchNodeShellDom,
      queuePresetCommand,
      resetNodeShellState,
      scheduleNodeShellPolling,
    } = options;

    documentRef.querySelectorAll("[data-node-terminal-preset]").forEach((button) => {
      button.addEventListener("click", async () => {
        const command = getNodeTerminalPresetCommand(button.dataset.nodeTerminalPreset);
        if (!command) {
          return;
        }

        if (!nodeShellWritable()) {
          showToast("当前会话还未就绪，请先打开或刷新 Web Shell。", { tone: "warn" });
          patchNodeShellDom();
          return;
        }

        try {
          await queuePresetCommand(command);
          appState.nodeTerminal.history = [
            command,
            ...appState.nodeTerminal.history.filter((item) => item !== command),
          ].slice(0, 20);
          appState.nodeTerminal.historyIndex = -1;
          showToast(`已将“${button.textContent.trim()}”发送到 ${getNodeDisplayName(node)}。`, { tone: "ok" });
          patchNodeShellDom(true);
          focusNodeShellTerminal();
          scheduleNodeShellPolling(200, { resetTracker: true });
        } catch (error) {
          showToast(error instanceof Error ? error.message : "发送命令失败", { tone: "danger" });
          patchNodeShellDom();
        }
      });
    });

    documentRef.getElementById("node-shell-terminal")?.addEventListener("click", () => {
      focusNodeShellTerminal();
    });

    documentRef.getElementById("node-shell-open")?.addEventListener("click", async () => {
      appState.nodeTerminal.sessionStatus = "starting";
      patchNodeShellDom(true);
      showToast("正在建立会话，请稍候...", { tone: "info" });

      try {
        const session = await createNodeShellSession(node.id);
        showToast(`已为 ${getNodeDisplayName(node)} 建立 Web Shell 会话。`, { tone: "ok" });
        patchNodeShellDom(true);
        windowRef.requestAnimationFrame(() => {
          focusNodeShellTerminal();
        });
        scheduleNodeShellPolling(session.status === "open" ? 600 : 200, { resetTracker: true });
      } catch (error) {
        resetNodeShellState();
        showToast(error instanceof Error ? error.message : "创建会话失败", { tone: "danger" });
        patchNodeShellDom();
      }
    });

    documentRef.getElementById("node-shell-refresh")?.addEventListener("click", async () => {
      if (!appState.nodeTerminal.sessionId) {
        return;
      }

      try {
        await loadNodeShellSession(appState.nodeTerminal.sessionId, { forceScroll: true });
        showToast("当前 Web Shell 会话已刷新。", { tone: "ok" });
        patchNodeShellDom(true);
        focusNodeShellTerminal();
        scheduleNodeShellPolling(600, { resetTracker: true });
      } catch (error) {
        showToast(error instanceof Error ? error.message : "获取会话失败", { tone: "danger" });
        patchNodeShellDom();
      }
    });

    documentRef.getElementById("node-shell-close")?.addEventListener("click", async () => {
      if (!appState.nodeTerminal.sessionId) {
        return;
      }

      const confirmed = await confirmDialog({
        title: "结束 Web Shell 会话",
        message: "会话中正在运行的进程可能被终止。",
        confirmLabel: "结束会话",
        danger: true,
      });
      if (!confirmed) {
        return;
      }

      try {
        await closeNodeShellSession(appState.nodeTerminal.sessionId);
        clearNodeShellInputState();
        clearNodeShellPolling();
        showToast("当前 Web Shell 会话已结束。", { tone: "ok" });
        patchNodeShellDom(true);
      } catch (error) {
        showToast(error instanceof Error ? error.message : "关闭会话失败", { tone: "danger" });
        patchNodeShellDom();
      }
    });

    documentRef.getElementById("node-shell-copy-output")?.addEventListener("click", async (event) => {
      const text = nodeShellView.cleanTerminalScreenOutput(
        appState.nodeTerminal.sessionOutput || nodeShellScreenContent(),
      );
      const originalLabel = event.currentTarget.textContent;
      const ok = await navigatorRef.clipboard.writeText(text).then(() => true, () => false);
      event.currentTarget.textContent = ok ? "已复制输出" : "复制失败";
      windowRef.setTimeout(() => {
        event.currentTarget.textContent = originalLabel;
      }, 1600);
    });
  }

  function handleNodeShellAutoOpen() {
    const params = new URLSearchParams(windowRef.location.search);
    if (page === "shell" && params.get("auto_open_shell") === "1" && !getNodeShellAutoLaunchHandled()) {
      setNodeShellAutoLaunchHandled(true);
      windowRef.setTimeout(() => {
        documentRef.getElementById("node-shell-open")?.click();
      }, 160);

      const cleanUrl = new URL(windowRef.location.href);
      cleanUrl.searchParams.delete("auto_open_shell");
      windowRef.history.replaceState({}, "", `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
    }
  }

  function handleNodeShellInitialFocus(hasSession, callbacks) {
    const {
      clearNodeShellPolling,
      focusNodeShellTerminal,
      scheduleNodeShellPolling,
    } = callbacks;

    if (hasSession) {
      scheduleNodeShellPolling(1200);
      windowRef.requestAnimationFrame(() => {
        focusNodeShellTerminal();
      });
      return;
    }

    clearNodeShellPolling();
  }

  return {
    bindNodeShellEvents,
    handleNodeShellAutoOpen,
    handleNodeShellInitialFocus,
  };
}
