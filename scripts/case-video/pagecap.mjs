// Usage: node pagecap.mjs <url> <out.jpg> [width] [mobile|desktop] [maxHeight] [dpr]
// Full-page capture of a live site at 2x for the reels. The viewport is grown
// to the whole page so every scroll reveal fires and sticky headers sit at
// the top, then the page is shot in one piece. Cookie banners are hidden.
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [url, out, wArg, mobileArg, maxArg, dprArg] = process.argv.slice(2);
const DPR = Number(dprArg ?? 2);
// STITCH=1: shoot the page one screen at a time after each scroll, so
// sections that only animate in when scrolled into view are captured shown.
const STITCH = !!process.env.STITCH;
const W = Number(wArg ?? 1280);
const MOBILE = mobileArg === "mobile";
const MAX = Number(maxArg ?? 9000);
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "pagecap-"))}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t;
for (let i = 0; i < 50; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (t.find((x) => x.type === "page")) break; } catch {} await sleep(200); }
const ws = new WebSocket(t.find((x) => x.type === "page").webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.result?.value;

const vh = MOBILE ? 844 : 900;
await send("Emulation.setDeviceMetricsOverride", { width: W, height: vh, deviceScaleFactor: DPR, mobile: MOBILE });
if (MOBILE) await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" });
await send("Network.enable");
// Third-party chat pop-ups are not part of the site design
await send("Network.setBlockedURLs", { urls: ["*chat-widget.neexa.ai*"] });
await send("Page.enable");
await send("Page.navigate", { url });
await sleep(6000);
// Walk down the page once at the real viewport so lazy images and reveals load
const full = await ev("document.documentElement.scrollHeight");
for (let y = 0; y < full; y += vh * 0.8) { await ev(`scrollTo(0, ${y})`); await sleep(250); }
await ev("scrollTo(0, 0)");
await sleep(1200);
await ev(`(() => { for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e);
  if (!['fixed','sticky'].includes(s.position)) continue; const r = e.getBoundingClientRect();
  if (r.width * r.height > innerWidth * innerHeight * 0.5) continue;
  if (/cookie|consent/i.test(e.innerText || '')) e.style.setProperty('display','none','important'); } })()`);
// Third-party chat and widget layers
await ev(`document.querySelectorAll('iframe[title*="Chat" i], [id$="pinned-layer"], behold-widget').forEach(e => e.style.setProperty('display','none','important'))`);
const h = Math.min(MAX, await ev("document.documentElement.scrollHeight"));
if (!STITCH) {
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 86, captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: h, scale: 1 } });
  writeFileSync(out, Buffer.from(shot.result.data, "base64"));
} else {
  const { mkdtempSync: md } = await import("node:fs");
  const dir = md(join(tmpdir(), "stitch-"));
  const parts = [];
  for (let y = 0, k = 0; y < h; y += vh, k++) {
    await ev(`scrollTo(0, ${y})`);
    await sleep(1100);
    if (k === 1) {
      // fixed and sticky bars would repeat in every slice: hide them after the first
      await ev(`(() => { for (const e of document.querySelectorAll('body *')) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') e.style.setProperty('visibility','hidden','important'); } })()`);
    }
    const sy = await ev("scrollY");
    const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: sy, width: W, height: vh, scale: 1 } });
    const f = join(dir, `p${String(k).padStart(3, "0")}.png`);
    writeFileSync(f, Buffer.from(shot.result.data, "base64"));
    parts.push({ f, top: sy });
  }
  writeFileSync(join(dir, "parts.json"), JSON.stringify({ parts, vh, h, dpr: DPR }));
  const { spawnSync } = await import("node:child_process");
  spawnSync("python3", ["-c", `
import json,sys
from PIL import Image
d=json.load(open(sys.argv[1])); s=d['dpr']; H=int(d['h']*s)
c=None
for p in d['parts']:
    im=Image.open(p['f']).convert('RGB')
    if c is None: c=Image.new('RGB',(im.width,H),'white')
    c.paste(im,(0,int(p['top']*s)))
c.save(sys.argv[2], quality=86)
`, join(dir, "parts.json"), out], { stdio: "inherit" });
}
console.log(`${out}: ${W}x${h} css px at ${DPR}x`);
ws.close(); chrome.kill(); process.exit(0);
