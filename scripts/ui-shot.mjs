// 临时取证工具：Edge headless + CDP 全页截图（登录后的页面）
// 用法: node scripts/ui-shot.mjs <pagePath> <outPng> [width] [height] [baseUrl] [user] [pass]
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [pagePath = "/terminal.html", outPng = "ui-shot.png", w = "1440", h = "900",
  baseUrl = "http://127.0.0.1:8125", user = "admin", pass = ""] = process.argv.slice(2);
const port = 9333;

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
  "--user-data-dir=" + path.join(process.env.TEMP, "ui-shot-profile"),
  "--no-first-run", "--disable-gpu", "--hide-scrollbars",
  "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/version`);
      return (await r.json()).webSocketDebuggerUrl;
    } catch { await sleep(250); }
  }
  throw new Error("edge devtools not up");
}

let msgId = 0;
const pending = new Map();
let ws;
function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
}

const wsUrl = await getWs();
ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    const { resolve, reject } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result);
  }
};

const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
const S = (method, params = {}) => send(method, params, sessionId);

await S("Page.enable");
await S("Runtime.enable");
await S("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 2, mobile: +w < 700 });

// login
await S("Page.navigate", { url: baseUrl + "/login.html" });
await sleep(1500);
const loginEval = await S("Runtime.evaluate", {
  expression: `fetch('/api/v1/auth/login',{method:'POST',headers:{'content-type':'application/json'},credentials:'include',body:JSON.stringify({username:${JSON.stringify(user)},password:${JSON.stringify(pass)}})}).then(r=>r.status)`,
  awaitPromise: true, returnByValue: true,
});
console.log("login status:", loginEval.result?.value ?? loginEval.exceptionDetails?.exception?.description);

await S("Page.navigate", { url: baseUrl + pagePath });
// wait for #page-content[data-rendered="1"] or max 8s
for (let i = 0; i < 32; i++) {
  const r = await S("Runtime.evaluate", {
    expression: `document.querySelector('#page-content')?.dataset.rendered`,
    returnByValue: true,
  });
  if (r.result?.value === "1") break;
  await sleep(250);
}
await sleep(1200); // let entrance animations settle

const shot = await S("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
fs.writeFileSync(outPng, Buffer.from(shot.data, "base64"));
console.log("saved", outPng);

ws.close();
edge.kill();
process.exit(0);
