import { showToast } from "../components/feedback.js";
import {
  getLiveCostSummary,
  getLiveNodes,
  getLiveProbes,
  getLiveTasks,
  getPlatformContext,
} from "../services/runtime-api.js";
import {
  appState,
  setCostSummary,
  setNodes,
  setPlatformContext,
  setProbes,
  setTasks,
} from "../store/runtime-store.js";

/*
 * 总览驾驶舱轮询引擎（会审二轮 BM1/BM2/BM4/BM5/BM6 落地）：
 *  - 60s 快环 = nodes + platform-context；300s 慢环 = probes + costs/summary；
 *    15s 条件环 = tasks（仅在途任务时，模范 tasks-page-actions 三闸）。
 *  - 失败：AbortController 8s、allSettled 互不牵连、指数退避 60→300s cap ±20% 抖动、
 *    single-flight（手动/自动 join 同一 Promise）、hidden 暂停 visible 补拍。
 *  - 补丁：槽级 html diff；槽内含键盘焦点时跳过本拍（护栏1）；F 预览表不进环（护栏3）。
 *  - 心跳：每成功拍一次性 ring（禁止常驻呼吸）；数据失败只把「更新于」变灰——
 *    「●在线」仍由 /healthz 通道单独驱动（BM1 双通道拆开）。
 */
export function createOverviewCockpitEngine({
  documentRef = document,
  windowRef = window,
  slotsProvider,
  eventsHealthSink,
  beforeManualRefresh,
}) {
  const FAST_MS = 60000;
  const SLOW_MS = 300000;
  const TASKS_MS = 15000;
  const BACKOFF_CAP_MS = 300000;
  const FETCH_TIMEOUT_MS = 8000;

  const clockFormatter = new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  let started = false;
  let fastTimer = null;
  let slowTimer = null;
  let tasksTimer = null;
  let failStreak = 0;
  let fastInflight = null;
  let slowInflight = null;
  let tasksInflight = null;
  const lastHtml = new Map();

  function jitter(ms) {
    return Math.round(ms * (1 + (Math.random() * 0.4 - 0.2)));
  }

  function fastDelay() {
    const base =
      failStreak > 0 ? Math.min(BACKOFF_CAP_MS, FAST_MS * 2 ** Math.min(failStreak, 3)) : FAST_MS;
    return jitter(base);
  }

  // 复用 runtime-api 服务层（自带解包与 collectionHealth 记账），只加超时护栏。
  async function withTimeout(promise, ms = FETCH_TIMEOUT_MS) {
    let timer = null;
    try {
      return await Promise.race([
        promise,
        new Promise((resolve, reject) => {
          timer = windowRef.setTimeout(() => reject(new Error(`${ms}ms 超时`)), ms);
        }),
      ]);
    } finally {
      if (timer) {
        windowRef.clearTimeout(timer);
      }
    }
  }

  function isHidden() {
    return documentRef.visibilityState === "hidden";
  }

  function flashFleetChanged(el) {
    el.querySelectorAll(".fleet-counts b").forEach((node) => {
      node.classList.add("fb-changed");
      node.addEventListener("animationend", () => node.classList.remove("fb-changed"), { once: true });
    });
  }

  function patchSlots() {
    if (typeof slotsProvider !== "function") {
      return;
    }
    for (const slot of slotsProvider()) {
      const el = documentRef.getElementById(slot.id);
      if (!el) {
        continue;
      }
      // 与「上次写入的字符串」比，不与 el.innerHTML 比——序列化差异会造成全槽假重写。
      const previous = lastHtml.has(slot.id) ? lastHtml.get(slot.id) : el.innerHTML;
      if (previous === slot.html) {
        continue;
      }
      if (el.contains(documentRef.activeElement)) {
        // BM2 护栏1：光标在槽内就不换 DOM，下一拍重试（防误点 72×26 小动作）。
        continue;
      }
      el.innerHTML = slot.html;
      lastHtml.set(slot.id, slot.html);
      if (slot.id === "cockpit-fleet-slot") {
        flashFleetChanged(el);
      }
    }
    const navCount = documentRef.getElementById("nav-node-count");
    if (navCount) {
      navCount.textContent = String(appState.nodes.length);
    }
  }

  function stampFresh() {
    const el = documentRef.getElementById("data-updated-at");
    if (!el) {
      return;
    }
    el.textContent = clockFormatter.format(new Date());
    el.classList.remove("is-stale");
    el.removeAttribute("title");
  }

  function stampStale() {
    const el = documentRef.getElementById("data-updated-at");
    if (!el) {
      return;
    }
    el.classList.add("is-stale");
    el.title = "数据读取失败，自动退避重试中";
  }

  function pingHeart() {
    const dot = documentRef.getElementById("cockpit-ping");
    if (!dot) {
      return;
    }
    dot.classList.remove("is-ping");
    void dot.offsetWidth;
    dot.classList.add("is-ping");
  }

  function hasInFlightTasks() {
    return (appState.tasks || []).some((task) =>
      ["new", "queued", "running"].includes(String(task.status || "new").toLowerCase()),
    );
  }

  function scheduleFast() {
    windowRef.clearTimeout(fastTimer);
    if (isHidden()) {
      // hidden 期间环整个停下；visibilitychange 恢复时补拍（BM1）。
      fastTimer = null;
      return;
    }
    fastTimer = windowRef.setTimeout(() => {
      void runFastTick().then(() => scheduleFast());
    }, fastDelay());
  }

  function scheduleSlow() {
    windowRef.clearTimeout(slowTimer);
    if (isHidden()) {
      slowTimer = null;
      return;
    }
    slowTimer = windowRef.setTimeout(() => {
      void runSlowTick().then(() => scheduleSlow());
    }, jitter(SLOW_MS));
  }

  function scheduleTasks() {
    windowRef.clearTimeout(tasksTimer);
    if (isHidden() || !hasInFlightTasks()) {
      tasksTimer = null;
      return;
    }
    tasksTimer = windowRef.setTimeout(() => void runTasksTick(), jitter(TASKS_MS));
  }

  async function runFastTick() {
    if (isHidden()) {
      return false;
    }
    if (fastInflight) {
      return fastInflight;
    }
    fastInflight = (async () => {
      const [nodes, context] = await Promise.allSettled([
        withTimeout(getLiveNodes()),
        withTimeout(getPlatformContext()),
      ]);
      let okCount = 0;
      if (nodes.status === "fulfilled") {
        setNodes(nodes.value);
        okCount += 1;
      }
      if (context.status === "fulfilled") {
        setPlatformContext(context.value);
        okCount += 1;
      }
      if (okCount > 0) {
        failStreak = 0;
        patchSlots();
        stampFresh();
        pingHeart();
      } else {
        failStreak += 1;
        stampStale();
      }
      if (hasInFlightTasks() && !tasksTimer) {
        void runTasksTick();
      }
      return okCount > 0;
    })();
    try {
      return await fastInflight;
    } finally {
      fastInflight = null;
    }
  }

  async function runSlowTick() {
    if (isHidden()) {
      return false;
    }
    if (slowInflight) {
      return slowInflight;
    }
    slowInflight = (async () => {
      const [probes, costSummary] = await Promise.allSettled([
        withTimeout(getLiveProbes()),
        withTimeout(getLiveCostSummary()),
      ]);
      if (probes.status === "fulfilled") {
        setProbes(probes.value);
      }
      if (costSummary.status === "fulfilled") {
        setCostSummary(costSummary.value);
      }
      patchSlots();
      return probes.status === "fulfilled" || costSummary.status === "fulfilled";
    })();
    try {
      return await slowInflight;
    } finally {
      slowInflight = null;
    }
  }

  async function runTasksTick() {
    if (isHidden()) {
      return false;
    }
    if (tasksInflight) {
      return tasksInflight;
    }
    tasksInflight = (async () => {
      try {
        const tasks = await withTimeout(getLiveTasks());
        setTasks(tasks);
        if (typeof eventsHealthSink === "function") {
          eventsHealthSink(true);
        }
        patchSlots();
        return true;
      } catch {
        if (typeof eventsHealthSink === "function") {
          eventsHealthSink(false);
        }
        return false;
      }
    })();
    let result;
    try {
      result = await tasksInflight;
    } finally {
      tasksInflight = null;
    }
    scheduleTasks();
    return result;
  }

  function onVisibilityChange() {
    if (isHidden()) {
      windowRef.clearTimeout(fastTimer);
      windowRef.clearTimeout(slowTimer);
      windowRef.clearTimeout(tasksTimer);
      fastTimer = slowTimer = tasksTimer = null;
      return;
    }
    void runFastTick().then(() => scheduleFast());
    void runSlowTick();
    if (hasInFlightTasks() && !tasksTimer) {
      void runTasksTick();
    }
  }

  function onFleetSegmentClick(event) {
    const seg = event.target?.closest?.("[data-scroll-node]");
    if (!seg) {
      return;
    }
    const row = documentRef.querySelector(
      `[data-alert-node="${CSS.escape(seg.dataset.scrollNode || "")}"]`,
    );
    if (!row) {
      return;
    }
    row.scrollIntoView({ behavior: "smooth", block: "center" });
    row.classList.remove("is-flash");
    void row.offsetWidth;
    row.classList.add("is-flash");
    windowRef.setTimeout(() => row.classList.remove("is-flash"), 1200);
  }

  function start() {
    if (started) {
      return;
    }
    started = true;
    documentRef.addEventListener("visibilitychange", onVisibilityChange);
    documentRef.addEventListener("click", onFleetSegmentClick);
    scheduleFast();
    scheduleSlow();
  }

  // BM5：手动刷新 join 同一 tick（single-flight），禁止走整页 renderPage（入场重放+22 GET 风暴）。
  // BI/BM2 折中：手动刷新先解除行序冻结（位次降级只在这里/重进页发生），再补丁。
  async function manualRefresh(button) {
    if (button.dataset.busy === "1") {
      return;
    }
    button.dataset.busy = "1";
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    if (typeof beforeManualRefresh === "function") {
      beforeManualRefresh();
    }
    const results = await Promise.all([
      runFastTick(),
      runSlowTick(),
      hasInFlightTasks() ? runTasksTick() : Promise.resolve(true),
    ]);
    const anyOk = results.some(Boolean);
    if (!anyOk) {
      showToast("刷新失败：控制面数据不可达，已按退避自动重试。", { tone: "danger" });
    } else {
      stampFresh();
      pingHeart();
    }
    button.dataset.busy = "0";
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }

  return {
    manualRefresh,
    start,
  };
}
