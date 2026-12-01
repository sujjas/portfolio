// Usage: node reel.mjs <slug> <out.mp4> [seconds] [baseUrl]
//
// Renders a 9:16 interaction reel (app/reels/[slug], dev server only) to a
// 1080 x 1920, 60 fps H.264 video, frame-exact. The page's clock (JS timers,
// rAF, CSS animations) is frozen between frames; the reel is started at
// frame 0 through window.__reelStart once fonts and images have loaded, then
// advanced 1/60 s per frame. The still tail is trimmed to a 2.5 s hold.
import { spawn, spawnSync } from "node:child_process";
import { writeFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [slug, out, secArg, baseArg] = process.argv.slice(2);
const SECONDS = Number(secArg ?? 15);
const BASE = baseArg ?? "http://localhost:3300";
const W = 450, H = 800, DPR = 2.4, FPS = 60, RUN = 0.25, HOLD = 2.5;
const dir = mkdtempSync(join(tmpdir(), `reel-${slug}-`));
mkdirSync(dir, { recursive: true });

const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--hide-scrollbars", "--mute-audio", `--remote-debugging-port=${port}`,
   `--user-data-dir=${mkdtempSync(join(tmpdir(), "reelchrome-"))}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.find((t) => t.type === "page")) break; } catch {}
  await sleep(200);
}
const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (x) => (await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.result?.value;

const CLOCK = `(() => {
  window.__reelRenderer = true;
  const rp = performance.now.bind(performance), rd = Date.now;
  let rate = 1, realAt = rp(), virtAt = rp();
  const now = () => virtAt + (rp() - realAt) * rate;
  const dOff = rd() - rp();
  window.__clock = { now, set(r) { virtAt = now(); realAt = rp(); rate = r; }, seek(v) { virtAt = v; realAt = rp(); } };
  performance.now = now;
  Date.now = () => Math.round(dOff + now());
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) => raf(() => cb(now()));
  const st = window.setTimeout.bind(window), ct = window.clearTimeout.bind(window);
  const map = new Map(); let seq = 1;
  window.setTimeout = (fn, ms = 0, ...a) => {
    const h = seq++; const due = now() + (+ms || 0);
    const tick = () => { if (!map.has(h)) return; if (now() >= due) { map.delete(h); typeof fn === 'function' && fn(...a); return; }
      map.set(h, st(tick, rate > 0 ? Math.max(1, (due - now()) / rate) : 8)); };
    map.set(h, st(tick, rate > 0 ? Math.max(0, (+ms || 0) / rate) : 8)); return h;
  };
  window.clearTimeout = (h) => { const r = map.get(h); if (r !== undefined) { ct(r); map.delete(h); } };
})();`;
const HIDE = `nextjs-portal,[data-nextjs-toast],[data-next-badge-root],#__next-build-watcher,[data-agentation-root],[data-agentation-toolbar]{display:none!important}`;

await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: DPR, mobile: false });
await send("Network.enable");
await send("Network.setBlockedURLs", { urls: ["*localhost:4747*"] });
await send("Page.enable");
await send("Animation.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: CLOCK });
await send("Page.addScriptToEvaluateOnNewDocument", { source: `addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(HIDE)};document.documentElement.appendChild(s)});` });
const setRate = async (r) => { await ev(`window.__clock && window.__clock.set(${r})`); await send("Animation.setPlaybackRate", { playbackRate: r }); };

// Load once to warm fonts, images and compiled chunks, then load for real.
await send("Page.navigate", { url: `${BASE}/reels/${slug}` });
await sleep(8000);
await send("Page.navigate", { url: `${BASE}/reels/${slug}` });
for (let i = 0; i < 60; i++) { if (await ev("typeof window.__reelStart === 'function'")) break; await sleep(250); }
await ev("document.fonts.ready.then(() => true)");
await sleep(1500);

await setRate(0);
await ev("window.__reelStart()");
await sleep(300); // React mounts (its scheduler is not on the frozen clock)
// Preload the reel's own images and fonts that mount with it
await setRate(1); await sleep(10); await setRate(0);
await sleep(1200);

const total = Math.round(SECONDS * FPS);
const hashes = [];
// The JS clock is set to each frame's exact time (sleep timing drifts, and a
// loop must land back where it started). CSS transitions get a short real
// step at RUN speed alongside, which is close enough for them.
const v0 = await ev("window.__clock.now()");
for (let i = 0; i < total; i++) {
  if (i > 0) { await setRate(RUN); await sleep(1000 / FPS / RUN); await setRate(0); }
  await ev(`window.__clock.seek(${v0 + (i * 1000) / FPS})`);
  // two frames for rAF-driven state to render at the new time
  await ev("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))");
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
  const buf = Buffer.from(shot.result.data, "base64");
  writeFileSync(join(dir, `f${String(i).padStart(5, "0")}.png`), buf);
  hashes.push(createHash("md5").update(buf).digest("hex"));
  if (i % 180 === 0) console.log(`  ${slug} frame ${i}/${total}`);
}
ws.close(); chrome.kill();

// Trim the still tail to HOLD seconds after the last frame that changed.
let last = 0;
for (let i = 1; i < hashes.length; i++) if (hashes[i] !== hashes[i - 1]) last = i;
// LOOP=1 keeps every frame: a seamless loop must end where it began
const keep = process.env.LOOP ? hashes.length : Math.min(hashes.length, last + Math.round(HOLD * FPS));
const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(FPS), "-i", join(dir, "f%05d.png"), "-frames:v", String(keep),
  "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-profile:v", "high", "-movflags", "+faststart", "-r", String(FPS), out], { stdio: "inherit" });
rmSync(dir, { recursive: true, force: true });
console.log(`${slug}: ${keep} frames (${(keep / FPS).toFixed(1)}s), last change at ${(last / FPS).toFixed(1)}s -> ${out}`, r.status === 0 ? "ok" : "ffmpeg failed");
process.exit(0);
