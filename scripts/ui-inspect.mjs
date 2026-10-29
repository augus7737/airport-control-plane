// 取证工具：登录后渲染页面，抽取关键节点的 computed style 与布局问题
// 用法: node scripts/ui-inspect.mjs <pagePath> [width] [height] [user] [pass]
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [pagePath = "/terminal.html", w = "1440", h = "900", user = "admin", pass = ""] = process.argv.slice(2);
const port = 9334;
const baseUrl = process.env.SHOT_BASE_URL || "http://127.0.0.1:8125";

function findEdge() {
  const cands = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  const hit = cands.find((p) => fs.existsSync(p));
  if (!hit) throw new Error("msedge not found");
  return hit;
}
const edge = spawn(findEdge(), [
  "--headless=new", `--remote-debugging-port=${port}`,
  "--user-data-dir=" + path.join(process.env.TEMP, "ui-inspect-profile"),
  "--no-first-run", "--disable-gpu",
], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getWs() {
  for (let i = 0; i < 40; i++) {
    try { return (await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()).webSocketDebuggerUrl; }
    catch { await sleep(250); }
  }
  throw new Error("devtools not up");
}
let msgId = 0; const pending = new Map(); let ws;
function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++msgId; pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
}
ws = new WebSocket(await getWs());
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    const { resolve, reject } = pending.get(m.id); pending.delete(m.id);
    m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result);
  }
};
const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
const S = (m, p = {}) => send(m, p, sessionId);
await S("Page.enable"); await S("Runtime.enable");
await S("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 700 });
await S("Page.navigate", { url: baseUrl + "/login.html" });
await sleep(1200);
await S("Runtime.evaluate", {
  expression: `fetch('/api/v1/auth/login',{method:'POST',headers:{'content-type':'application/json'},credentials:'include',body:JSON.stringify({username:${JSON.stringify(user)},password:${JSON.stringify(pass)}})}).then(r=>r.status)`,
  awaitPromise: true, returnByValue: true,
});
await S("Page.navigate", { url: baseUrl + pagePath });
for (let i = 0; i < 40; i++) {
  const r = await S("Runtime.evaluate", { expression: `document.querySelector('#page-content')?.dataset.rendered`, returnByValue: true });
  if (r.result?.value === "1") break;
  await sleep(250);
}
await sleep(1500);

const probe = await S("Runtime.evaluate", {
  returnByValue: true,
  expression: `(() => {
    const out = { page: location.pathname, sections: [], issues: [] };
    const sel = [
      '.page-titlebar','h2','.page-hero','.eyebrow',
      '.terminal-operation-focus','.terminal-selection-summary','.terminal-selection-stat',
      '.terminal-composer-card','.mode-chip','.terminal-presets .chip,.chip','.terminal-node-grid','.terminal-node-card',
      '.terminal-run-list','.terminal-run-item','.terminal-output-grid','.terminal-output-card',
      '.terminal-window','.terminal-window-head','.terminal-screen','.single-terminal-input','.single-terminal-prompt',
      '.terminal-shell-toolbar','.button','.field input','.field select','.panel'
    ];
    const seen = new Set();
    for (const s of sel) {
      document.querySelectorAll(s).forEach((el, idx) => {
        if (idx > 1) return;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const key = s + ':' + idx;
        out.sections.push({
          sel: s, key,
          text: (el.textContent || '').trim().slice(0, 46),
          rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
          bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor, radius: cs.borderTopLeftRadius,
          fs: cs.fontSize, fw: cs.fontWeight, shadow: cs.boxShadow === 'none' ? '' : cs.boxShadow.slice(0, 40),
          display: cs.display, pad: cs.padding,
        });
      });
    }
    // horizontal overflow?
    out.docScrollW = document.documentElement.scrollWidth;
    out.viewW = window.innerWidth;
    // invisible / collapsed important blocks
    document.querySelectorAll('.terminal-node-grid,.terminal-run-list,.terminal-output-grid,.terminal-window,.single-terminal-input,.terminal-presets').forEach(el => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (r.width === 0 || r.height === 0 || cs.display === 'none') {
        out.issues.push('collapsed: ' + el.className + ' display=' + cs.display);
      }
    });
    // same bg as page (invisible separation)?
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    out.bodyBg = bodyBg;
    // font stack actually resolved?
    out.bodyFont = getComputedStyle(document.body).fontFamily.slice(0, 60);
    // empty state text presence
    out.emptyText = Array.from(document.querySelectorAll('.empty,.page-loading,p')).map(e => e.textContent.trim()).filter(t => t && t.length < 40).slice(0, 8);
    return out;
  })()`,
});
console.log(JSON.stringify(probe.result, null, 1));
ws.close(); edge.kill(); process.exit(0);
