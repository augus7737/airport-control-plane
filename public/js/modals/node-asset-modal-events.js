export function createNodeAssetModalEventsModule(dependencies = {}) {
  const { documentRef = document } = dependencies;

  function bindEscapeClose(modal, close) {
    if (modal.dataset.escapeBound === "1") {
      return;
    }

    modal.dataset.escapeBound = "1";
    documentRef.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("open")) {
        return;
      }

      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const controls = [...modal.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      )].filter((element) => element.getClientRects().length > 0);
      if (controls.length === 0) {
        return;
      }

      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && documentRef.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && documentRef.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function bindManualModalEvents({ modal, openButton, closeButton, form, resetButton, message, open, close }) {
    openButton?.addEventListener("click", open);
    closeButton.addEventListener("click", close);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        close();
      }
    });
    resetButton?.addEventListener("click", () => {
      form.reset();
      message.innerHTML = "";
    });
  }

  function bindAssetModalCoreEvents({ modal, closeButton, close, resetButton, fillForm }) {
    closeButton.onclick = close;
    modal.onclick = (event) => {
      if (event.target === modal) {
        close();
      }
    };
    if (resetButton) {
      resetButton.onclick = fillForm;
    }
  }

  function bindAssetModalOpenTriggers({ openButton, onOpenCurrentNode, onOpenFromNodeId }) {
    if (openButton) {
      openButton.onclick = onOpenCurrentNode;
    }

    if (documentRef.body?.dataset.assetModalTriggerBound === "1") {
      return;
    }

    if (documentRef.body) {
      documentRef.body.dataset.assetModalTriggerBound = "1";
    }

    documentRef.addEventListener("click", (event) => {
      const trigger = event.target instanceof Element
        ? event.target.closest("[data-open-asset-modal]")
        : null;

      if (!trigger) {
        return;
      }

      onOpenFromNodeId(trigger.getAttribute("data-open-asset-modal"));
    });
  }

  return {
    bindAssetModalCoreEvents,
    bindAssetModalOpenTriggers,
    bindEscapeClose,
    bindManualModalEvents,
  };
}
