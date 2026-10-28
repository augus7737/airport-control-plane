// 反馈层组件（design-apple §5.4/§5.6；ia.md 2.8/2.9 的组件底座）
// 只提供 showToast / confirmDialog 两个入口：
// - 不替换现有 46 处 alert/confirm 调用（接线是后续任务）；
// - 样式全部在 feedback.css，色值全部走 tokens.css，组件层零硬编码；
// - 动效只用 transform/opacity，prefers-reduced-motion 由 base.css 全局开关接管。

const TOAST_EXIT_MS = 250;
const CONFIRM_EXIT_MS = 200;

let toastZone = null;

function getToastZone() {
  if (toastZone && toastZone.isConnected) {
    return toastZone;
  }
  toastZone = document.createElement("div");
  toastZone.className = "fb-toast-zone";
  toastZone.id = "fb-toast-zone";
  toastZone.setAttribute("aria-live", "polite");
  document.body.appendChild(toastZone);
  return toastZone;
}

/**
 * 右上滑入的 toast（spring 进 / ease-in 出），3s 后自动滑出。
 * @param {string} message 文案
 * @param {{ tone?: "ok" | "info" | "warn" | "danger", duration?: number }} [options]
 * @returns {{ dismiss: () => void, el: HTMLElement }}
 */
export function showToast(message, options = {}) {
  const tone = ["ok", "info", "warn", "danger"].includes(options.tone) ? options.tone : "info";
  const duration = Number.isFinite(options.duration) ? Math.max(0, options.duration) : 3000;

  const zone = getToastZone();
  const el = document.createElement("div");
  el.className = `fb-toast fb-tone-${tone}`;
  el.setAttribute("role", "status");

  const dot = document.createElement("span");
  dot.className = "fb-toast-dot";
  dot.setAttribute("aria-hidden", "true");

  const text = document.createElement("span");
  text.className = "fb-toast-text";
  text.textContent = String(message ?? "");

  const close = document.createElement("button");
  close.type = "button";
  close.className = "fb-toast-close";
  close.setAttribute("aria-label", "关闭通知");
  close.textContent = "×";

  el.append(dot, text, close);
  zone.appendChild(el);

  let dismissed = false;
  const dismiss = () => {
    if (dismissed || !el.isConnected) {
      return;
    }
    dismissed = true;
    el.classList.add("fb-out");
    setTimeout(() => el.remove(), TOAST_EXIT_MS);
  };
  close.addEventListener("click", dismiss);
  if (duration > 0) {
    setTimeout(dismiss, duration);
  }
  return { dismiss, el };
}

function trapFocus(container, event) {
  if (event.key !== "Tab") {
    return;
  }
  const focusables = Array.from(
    container.querySelectorAll("button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"),
  );
  if (!focusables.length) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/**
 * 破坏性/确认动作的对话框（替代 window.confirm 的组件底座）。
 * 焦点陷阱 + Esc 取消 + 关闭后焦点归还触发器；弹簧入场（§5.4），退场走 --ease-in。
 * @param {{ title: string, message?: string, confirmLabel?: string, cancelLabel?: string, danger?: boolean }} options
 * @returns {Promise<boolean>} 确认 true / 取消 false
 */
export function confirmDialog(options = {}) {
  return new Promise((resolve) => {
    const trigger = document.activeElement;

    const backdrop = document.createElement("div");
    backdrop.className = "fb-confirm-backdrop";

    const dialog = document.createElement("div");
    dialog.className = `fb-confirm${options.danger ? " fb-danger" : ""}`;
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.tabIndex = -1;

    const titleId = `fb-confirm-title-${Date.now().toString(36)}`;
    dialog.setAttribute("aria-labelledby", titleId);

    const title = document.createElement("h3");
    title.id = titleId;
    title.className = "fb-confirm-title";
    title.textContent = String(options.title ?? "确认操作");

    const body = document.createElement("div");
    body.className = "fb-confirm-body";
    if (options.message) {
      const p = document.createElement("p");
      p.textContent = String(options.message);
      body.appendChild(p);
    }

    const actions = document.createElement("div");
    actions.className = "fb-confirm-actions";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "fb-confirm-btn";
    cancelBtn.textContent = String(options.cancelLabel ?? "取消");

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "fb-confirm-btn fb-confirm-primary";
    confirmBtn.textContent = String(options.confirmLabel ?? "确认");

    actions.append(cancelBtn, confirmBtn);
    dialog.append(title, body, actions);
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);
    document.body.classList.add("fb-lock-scroll");

    let settled = false;
    const finish = (result) => {
      if (settled) {
        return;
      }
      settled = true;
      document.removeEventListener("keydown", onKeydown, true);
      backdrop.classList.add("fb-closing");
      setTimeout(() => {
        backdrop.remove();
        document.body.classList.remove("fb-lock-scroll");
        if (trigger && trigger.isConnected && typeof trigger.focus === "function") {
          trigger.focus();
        }
      }, CONFIRM_EXIT_MS);
      resolve(result);
    };

    const onKeydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finish(false);
        return;
      }
      trapFocus(dialog, event);
    };

    cancelBtn.addEventListener("click", () => finish(false));
    confirmBtn.addEventListener("click", () => finish(true));
    backdrop.addEventListener("mousedown", (event) => {
      if (event.target === backdrop) {
        finish(false);
      }
    });
    document.addEventListener("keydown", onKeydown, true);

    requestAnimationFrame(() => {
      backdrop.classList.add("fb-open");
      confirmBtn.focus();
    });
  });
}

/**
 * 单值输入对话框（替代 window.prompt）。复用 confirm 的弹簧入场/焦点陷阱/Esc；
 * Enter 提交，取消/Esc 返回 null。
 * @param {{ title: string, message?: string, placeholder?: string, defaultValue?: string,
 *           inputType?: string, confirmLabel?: string, cancelLabel?: string }} options
 * @returns {Promise<string|null>}
 */
export function promptDialog(options = {}) {
  return new Promise((resolve) => {
    const trigger = document.activeElement;

    const backdrop = document.createElement("div");
    backdrop.className = "fb-confirm-backdrop";

    const dialog = document.createElement("div");
    dialog.className = "fb-confirm";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.tabIndex = -1;

    const titleId = `fb-prompt-title-${Date.now().toString(36)}`;
    dialog.setAttribute("aria-labelledby", titleId);

    const title = document.createElement("h3");
    title.id = titleId;
    title.className = "fb-confirm-title";
    title.textContent = String(options.title ?? "输入");

    const body = document.createElement("div");
    body.className = "fb-confirm-body";
    if (options.message) {
      const p = document.createElement("p");
      p.textContent = String(options.message);
      body.appendChild(p);
    }

    const input = document.createElement("input");
    input.type = String(options.inputType || "text");
    input.className = "fb-prompt-input";
    input.placeholder = String(options.placeholder || "");
    input.value = String(options.defaultValue ?? "");
    input.setAttribute("aria-label", String(options.title ?? "输入"));

    const actions = document.createElement("div");
    actions.className = "fb-confirm-actions";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "fb-confirm-btn";
    cancelBtn.textContent = String(options.cancelLabel ?? "取消");

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "fb-confirm-btn fb-confirm-primary";
    confirmBtn.textContent = String(options.confirmLabel ?? "保存");

    actions.append(cancelBtn, confirmBtn);
    dialog.append(title, body, input, actions);
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);
    document.body.classList.add("fb-lock-scroll");

    let settled = false;
    const finish = (result) => {
      if (settled) {
        return;
      }
      settled = true;
      document.removeEventListener("keydown", onKeydown, true);
      backdrop.classList.add("fb-closing");
      setTimeout(() => {
        backdrop.remove();
        document.body.classList.remove("fb-lock-scroll");
        if (trigger && trigger.isConnected && typeof trigger.focus === "function") {
          trigger.focus();
        }
      }, CONFIRM_EXIT_MS);
      resolve(result);
    };

    const submit = () => finish(input.value);

    const onKeydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        finish(null);
        return;
      }
      if (event.key === "Enter" && (event.target === input || event.target === confirmBtn)) {
        event.preventDefault();
        submit();
        return;
      }
      trapFocus(dialog, event);
    };

    cancelBtn.addEventListener("click", () => finish(null));
    confirmBtn.addEventListener("click", submit);
    backdrop.addEventListener("mousedown", (event) => {
      if (event.target === backdrop) {
        finish(null);
      }
    });
    document.addEventListener("keydown", onKeydown, true);

    requestAnimationFrame(() => {
      backdrop.classList.add("fb-open");
      input.focus();
      input.select();
    });
  });
}
