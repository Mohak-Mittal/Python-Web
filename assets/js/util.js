// Small shared helpers: DOM, fetch cache, toasts, confetti, sound, mascot, rings.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const plural = (n, a, b = a + "s") => `${n} ${n === 1 ? a : b}`;
export const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
export const debounce = (fn, ms = 250) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
export const fmtMin = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60 ? (m % 60) + " min" : ""}`.trim();
export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const cache = new Map();
export async function fetchJSON(url) {
  if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); }));
  return cache.get(url);
}
export async function fetchText(url) {
  if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.text(); }));
  return cache.get(url);
}

// deterministic RNG (for daily challenge + stable shuffles)
export function rng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
export function shuffle(arr, rand = Math.random) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- toasts ----------
export function toast(html, { kind = "", ms = 3200, icon = "" } = {}) {
  const box = $("#toasts"); if (!box) return;
  const t = document.createElement("div"); t.className = `toast ${kind}`; t.setAttribute("role", "status");
  t.innerHTML = `${icon ? `<span style="font-size:1.5rem">${icon}</span>` : ""}<div>${html}</div>`;
  box.appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 320); }, ms);
}

// ---------- confetti ----------
let fxRun = false;
export function confetti(n = 140, origin) {
  if (reduceMotion()) return;
  const cv = $("#fx"); if (!cv) return; const ctx = cv.getContext("2d");
  cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
  const colors = ["#ffd343", "#5aa9ff", "#4ee0a0", "#ff6b8a", "#c49bff", "#ff9d4d"];
  const ox = (origin?.x ?? 0.5) * cv.width, oy = (origin?.y ?? 0.35) * cv.height, dpr = devicePixelRatio;
  const ps = Array.from({ length: n }, () => ({ x: ox, y: oy, vx: (Math.random() - .5) * 18 * dpr, vy: (-Math.random() * 15 - 4) * dpr, w: (6 + Math.random() * 7) * dpr, h: (4 + Math.random() * 6) * dpr, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: colors[Math.floor(Math.random() * colors.length)], life: 0 }));
  if (fxRun) return; fxRun = true;
  (function frame() {
    ctx.clearRect(0, 0, cv.width, cv.height); let alive = 0;
    for (const p of ps) {
      p.vy += .55 * dpr; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; p.life++;
      if (p.y < cv.height + 40 && p.life < 170) { alive++; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - p.life / 170); ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); }
    }
    if (alive) requestAnimationFrame(frame); else { ctx.clearRect(0, 0, cv.width, cv.height); fxRun = false; }
  })();
}
export function snakeRain() {
  if (reduceMotion()) return;
  for (let i = 0; i < 28; i++) {
    const s = document.createElement("div"); s.textContent = "🐍";
    s.style.cssText = `position:fixed;top:-60px;left:${Math.random() * 100}vw;font-size:${22 + Math.random() * 30}px;z-index:96;pointer-events:none;transition:transform ${2.4 + Math.random() * 2}s linear, opacity .4s;`;
    document.body.appendChild(s);
    requestAnimationFrame(() => { s.style.transform = `translateY(${innerHeight + 120}px) rotate(${Math.random() * 720 - 360}deg)`; });
    setTimeout(() => s.remove(), 5200);
  }
}

// ---------- tiny synth sounds (off by default) ----------
let actx;
export function beep(kind = "ok", enabled = true) {
  if (!enabled) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const seq = { ok: [[660, .09], [880, .12]], bad: [[220, .16], [165, .2]], up: [[523, .1], [659, .1], [784, .1], [1047, .22]], tick: [[880, .05]], done: [[784, .12], [988, .12], [1319, .25]] }[kind] || [];
    let t = actx.currentTime;
    for (const [f, d] of seq) {
      const o = actx.createOscillator(), g = actx.createGain(); o.type = kind === "bad" ? "sawtooth" : "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
    }
  } catch { /* audio blocked - fine */ }
}

// ---------- Pip the snake ----------
export function pip(mood = "idle", size = 120) {
  const mouth = { idle: `<path d="M44 74q16 12 32 0" stroke="#0b3d2a" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M42 70q18 22 36 0z" fill="#0b3d2a"/><path d="M50 79q10 7 20 0" fill="#ff6b8a"/>`,
    wow: `<ellipse cx="60" cy="78" rx="8" ry="10" fill="#0b3d2a"/>`,
    sad: `<path d="M46 82q14-12 28 0" stroke="#0b3d2a" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    think: `<path d="M48 78h24" stroke="#0b3d2a" stroke-width="4" stroke-linecap="round"/>` }[mood] || "";
  const brow = mood === "think" ? `<path d="M36 40l14-5M84 35l-14 5" stroke="#0b3d2a" stroke-width="4" stroke-linecap="round"/>` : mood === "sad" ? `<path d="M36 36l14 5M84 36l-14 5" stroke="#0b3d2a" stroke-width="4" stroke-linecap="round"/>` : "";
  const pupil = mood === "think" ? 'cx="52" cy="48"' : 'cx="50" cy="52"';
  const pupil2 = mood === "think" ? 'cx="82" cy="48"' : 'cx="70" cy="52"';
  return `<svg class="pip" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="Pip the snake, looking ${mood}">
    <path d="M18 104c-14-6-6-26 12-24 14 2 10 18 26 16 16-2 24-8 40-6" fill="none" stroke="#2fbf86" stroke-width="16" stroke-linecap="round"/>
    <path d="M18 104c-14-6-6-26 12-24 14 2 10 18 26 16 16-2 24-8 40-6" fill="none" stroke="#7bf0c0" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 14" opacity=".7"/>
    <rect x="22" y="22" width="76" height="68" rx="34" fill="#4ee0a0"/><rect x="30" y="58" width="60" height="30" rx="15" fill="#d9ffe9"/>
    <circle cx="44" cy="30" r="3" fill="#2fbf86"/><circle cx="76" cy="30" r="3" fill="#2fbf86"/><circle cx="60" cy="26" r="3" fill="#2fbf86"/>
    <g class="blink"><circle cx="46" cy="50" r="11" fill="#fff"/><circle cx="74" cy="50" r="11" fill="#fff"/></g>
    <circle ${pupil} r="5.5" fill="#0b3d2a"/><circle ${pupil2} r="5.5" fill="#0b3d2a"/><circle cx="52" cy="50" r="1.8" fill="#fff"/><circle cx="72" cy="50" r="1.8" fill="#fff"/>
    ${brow}${mouth}
    ${mood === "idle" || mood === "think" ? `<path class="tongue" d="M60 80v10m0 0l-4 5m4-5l4 5" stroke="#ff6b8a" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : ""}
    ${mood === "happy" ? `<circle cx="36" cy="66" r="5" fill="#ff9db4" opacity=".6"/><circle cx="84" cy="66" r="5" fill="#ff9db4" opacity=".6"/>` : ""}
  </svg>`;
}

// ---------- progress ring ----------
export function ring(pct, size = 56, color = "var(--good)", inner = "", stroke = 7) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - clamp(pct, 0, 100) / 100);
  return `<span class="ring" style="width:${size}px;height:${size}px;position:relative;display:inline-grid;place-items:center;flex:none">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg);position:absolute;inset:0"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)"/></svg>
    <span style="position:relative;font:700 ${Math.round(size * .27)}px var(--font-display)">${inner}</span></span>`;
}
