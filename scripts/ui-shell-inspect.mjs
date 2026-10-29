// 取证：节点终端(shell.html) 打开→发命令→滚轮下拉 三阶段渲染测量
// 用法: node scripts/ui-shell-inspect.mjs [w] [h] [outfile]
import { spawn } from "node:child_process";
import fs from "node:fs";

const W = Number(process.argv[2] || 1440), H = Number(process.argv[3] || 900);
const OUT = process.argv[4] || `shots/shell-${W}x${H}.json`;
const baseUrl = process.env.SHOT_BASE_URL || "http://127.0.0.1:8125";
const user = process.env.SHOT_USER || "admin", pass = process.env.SHOT_PASS || "nemRBedRF2gWDRHiJEfXYBpB";
const port = 9336;

function findEdge() {
  const c = ["C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"];
  return c.find((p) => fs.existsSync(p));
}
const edge = spawn(findEdge(), ["--headless=new", `--remote-debugging-port=${port}`,
  "--user-data-dir=" + (process.env.TEMP + "\\ui-shell-profile"), "--no-first-run", "--disable-gpu"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getWs() { for (let i = 0; i < 40; i++) { try { return (await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()).webSocketDebuggerUrl; } catch { await sleep(250); } } throw new Error("no devtools"); }
let msgId = 0; const pending = new Map(); let ws;
const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => { const id = ++msgId; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
ws = new WebSocket(await getWs());
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result); } };
const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
const S = (m, p = {}) => send(m, p, sessionId);
await S("Page.enable"); await S("Runtime.enable");
await S("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: W < 500 });

const evalJs = async (expression) => {
  const r = await S("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) return { evalError: r.exceptionDetails.exception?.description || r.exceptionDetails.text };
  return r.result?.value;
};

// 登录 + 取节点
await S("Page.navigate", { url: baseUrl + "/login.html" });
await sleep(1000);
await evalJs(`fetch('/api/v1/auth/login',{method:'POST',headers:{'content-type':'application/json'},credentials:'include',body:JSON.stringify({username:${JSON.stringify(user)},password:${JSON.stringify(pass)}})}).then(r=>r.status)`);
const nodeId = await evalJs(`fetch('/api/v1/nodes?limit=1',{credentials:'include'}).then(r=>r.json()).then(d=>(d.items||d.nodes||d)[0]?.id)`);
if (!nodeId) { console.log("NO NODES - seed first"); process.exit(1); }

const probe = () => evalJs(`(() => {
  const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; };
  const cs = (el, props) => { const s = getComputedStyle(el); const o = {}; props.forEach(p => o[p] = s[p]); return o; };
  const q = (sel) => document.querySelector(sel);
  const out = { docScrollH: document.documentElement.scrollHeight, winH: innerHeight, pageScrollY: scrollY };
  out.window = box(q('.single-terminal-window'));
  out.xtermReady = q('.single-terminal-window')?.classList.contains('shell-xterm-ready');
  const xw = q('.terminal-screen-xterm');
  out.xtermWrap = xw ? { ...box(xw), disp: getComputedStyle(xw).display } : null;
  const x = q('.xterm'); out.xterm = box(x);
  const vp = q('.xterm-viewport');
  if (vp) { const r = vp.getBoundingClientRect(); out.viewport = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), scrollTop: vp.scrollTop, scrollHeight: vp.scrollHeight, clientHeight: vp.clientHeight, ...cs(vp, ['overflowY','scrollbarWidth','width']) }; }
  const scr = q('.xterm-screen');
  if (scr) { out.screen = { ...box(scr), ...cs(scr, ['position','insetInlineStart','left']) }; const cv = scr.querySelector('canvas'); out.screenCanvas = cv ? box(cv) : null; }
  const rows = q('.xterm-rows'); out.rows = rows ? { ...box(rows), kids: rows.children.length } : null;
  const helper = q('.xterm-helper-textarea');
  if (helper) { const r = helper.getBoundingClientRect(); out.helperTextarea = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; }
  const layer = q('.xterm-text-layer'); out.textLayer = layer ? box(layer) : null;
  out.selects = Array.from(document.querySelectorAll('select')).map(s => ({ id: s.id, ...box(s), bg: getComputedStyle(s).backgroundColor }));
  out.menus = Array.from(document.querySelectorAll('[class*=menu],[class*=dropdown],[class*=popover]')).map(m => ({ cls: m.className, ...box(m) })).filter(m => m.w > 0);
  out.hint = q('#node-shell-input-hint')?.textContent?.trim().slice(0, 60) || null;
  out.legacyScreen = q('#node-shell-screen') ? { disp: getComputedStyle(q('#node-shell-screen')).display, text: q('#node-shell-screen').textContent.trim().slice(0, 60) } : null;
  return out;
})()`);

await S("Page.navigate", { url: baseUrl + `/shell.html?node_id=${encodeURIComponent(nodeId)}&auto_open_shell=1` });
let ready = false;
for (let i = 0; i < 60; i++) { await sleep(500); const r = await evalJs(`!!document.querySelector('.single-terminal-window.shell-xterm-ready')`); if (r === true) { ready = true; break; } }
await sleep(1200); // 让 ResizeObserver→fit 收敛到稳态再取样
const state1 = await probe();

// 发一条会刷屏的命令（预设按钮），制造可回滚内容
let state2 = null, state3 = null, wheel = null;
if (ready) {
  await evalJs(`(() => { const b = document.querySelector('[data-node-terminal-preset="system"]') || document.querySelector('[data-node-terminal-preset]'); b?.click(); return !!b; })()`);
  await sleep(2500);
  await S("Input.dispatchMouseEvent", { type: "mousePressed", x: Math.round(W / 2), y: Math.round((state1.window?.y || 0) + (state1.window?.h || 0) / 2), button: "left", clickCount: 1 });
  await S("Input.dispatchMouseEvent", { type: "mouseReleased", x: Math.round(W / 2), y: Math.round((state1.window?.y || 0) + (state1.window?.h || 0) / 2), button: "left", clickCount: 1 });
  for (let i = 0; i < 12; i++) { await evalJs(`(() => { const t = document.querySelector('.xterm-helper-textarea'); if (!t) return; t.focus(); })()`);
    await S("Input.dispatchKeyEvent", { type: "keyDown", text: "\r", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
    await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  }
  await sleep(1500);
  state2 = await probe();
  // 滚轮上滚（回看历史）：终端中部向上滚
  const cy = Math.round((state2.window?.y || 0) + (state2.window?.h || 0) / 2);
  wheel = { before: state2.viewport };
  for (let i = 0; i < 5; i++) {
    await S("Input.dispatchMouseEvent", { type: "mouseWheel", x: Math.round(W / 2), y: cy, deltaX: 0, deltaY: -240 });
  }
  await sleep(500);
  state3 = await probe();
}
fs.mkdirSync("shots", { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ W, H, nodeId, ready, state1, state2, state3, wheelBefore: wheel?.before }, null, 1));
console.log("written", OUT, "| ready:", ready);
ws.close(); edge.kill(); process.exit(0);
