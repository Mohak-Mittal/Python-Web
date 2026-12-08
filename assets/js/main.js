import { loadData, loadSearch, D } from "./data.js";
import { S, save, rankOf, streakAlive, addXP, award, touch } from "./store.js";
import { $, $$, esc, pip, toast, confetti, beep, snakeRain } from "./util.js";
import * as home from "./pages/home.js";
import * as browse from "./pages/browse.js";
import * as reader from "./pages/reader.js";
import * as quiz from "./pages/quiz.js";
import * as cards from "./pages/cards.js";
import * as play from "./pages/play.js";
import * as me from "./pages/me.js";

const view = $("#view");
let cleanup = null, routeSeq = 0;

// ---------- theme & text size ----------
const applyTheme = () => { document.documentElement.dataset.theme = S.settings.theme; document.documentElement.style.setProperty("--prose-size", S.settings.size + "px"); $("#themeBtn").textContent = S.settings.theme === "dark" ? "🌙" : "☀️"; $('meta[name="theme-color"]').content = S.settings.theme === "dark" ? "#15112b" : "#f3f0ff"; };
$("#themeBtn").addEventListener("click", () => { S.settings.theme = S.settings.theme === "dark" ? "light" : "dark"; save(); applyTheme(); });

// ---------- top bar live bits ----------
function paintTop() {
  const r = rankOf(); $("#xpNum").textContent = S.xp.toLocaleString(); $("#rankName").textContent = r.name;
  $("#flamePill b").textContent = `🔥 ${streakAlive() ? S.streak.count : 0}`;
}
document.addEventListener("pq:change", paintTop);

// ---------- router ----------
const NAV = { home: "#/", map: "#/map", quiz: "#/quiz", cards: "#/cards", play: "#/play", glossary: "#/glossary", me: "#/me", guide: "#/guide" };
function parse(hash) {
  const p = hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  const [a, b, c] = p;
  switch (a) {
    case undefined: return { page: "home" };
    case "map": return { page: "map" };
    case "level": return { page: "level", n: +b };
    case "topic": return { page: "topic", n: +b };
    case "read": return { page: "read", id: p.slice(1).join("/") };
    case "guide": return { page: "read", id: "guide/how-to-study", nav: "guide" };
    case "quiz": return b ? { page: "quiz", mode: b, n: +c } : { page: "quizhub" };
    case "cards": return b ? { page: "cards", mode: b, n: +c } : { page: "cardshub" };
    case "play": return { page: "play", code: b };
    case "glossary": return { page: "glossary" };
    case "me": return { page: "me" };
    default: return { page: "404" };
  }
}
async function route() {
  const seq = ++routeSeq; if (cleanup) { try { cleanup(); } catch { } cleanup = null; }
  const r = parse(location.hash); view.className = ""; view.removeAttribute("style");
  const navKey = r.nav || ({ home: "home", map: "map", level: "map", topic: "map", read: "map", quiz: "quiz", quizhub: "quiz", cards: "cards", cardshub: "cards", play: "play", glossary: "glossary", me: "me" }[r.page]);
  $$("[data-nav]").forEach(a => { if (a.dataset.nav === navKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  window.scrollTo(0, 0);
  const map = { home: () => home.render(view), map: () => browse.renderMap(view), level: () => browse.renderLevel(view, r), topic: () => browse.renderTopic(view, r),
    read: () => reader.render(view, r), quiz: () => quiz.renderQuiz(view, r), quizhub: () => quiz.renderHub(view), cards: () => cards.renderCards(view, r), cardshub: () => cards.renderCardsHub(view),
    play: () => play.render(view, r), glossary: () => cards.renderGlossary(view), me: () => me.render(view), "404": () => browse.notFound(view) };
  const titles = { home: "Python Quest — learn Python by playing", map: "World map", quizhub: "Quiz arena", cardshub: "Flashcards", play: "Playground", glossary: "Glossary", me: "Trophy room" };
  document.title = titles[r.page] && r.page !== "home" ? `${titles[r.page]} · Python Quest` : titles.home;
  try { const c = await map[r.page](); if (seq === routeSeq) cleanup = c; else if (c) c(); }
  catch (e) { console.error(e); view.innerHTML = `<div class="empty">${pip("sad", 110)}<h2>Something broke</h2><p class="muted">${esc(e.message)}</p><a class="btn primary" href="#/">Back home</a></div>`; }
  view.focus({ preventScroll: true });
}

// ---------- search palette (Ctrl/Cmd+K or /) ----------
const PAGES = [["🏠", "Home", "#/"], ["🗺️", "World map", "#/map"], ["🎯", "Quiz arena", "#/quiz"], ["🃏", "Flashcards", "#/cards"], ["🐍", "Playground", "#/play"], ["📖", "Glossary", "#/glossary"], ["🏆", "Trophy room", "#/me"], ["❓", "How to study", "#/guide"]];
function score(it, words) {
  const t = it.t.toLowerCase(), hay = `${t} ${it.d} ${it.k}`.toLowerCase(); let s = 0;
  for (const w of words) { if (!hay.includes(w)) return 0; s += t === w ? 100 : t.startsWith(w) ? 70 : t.includes(w) ? 50 : (it.k.toLowerCase().includes(w) ? 20 : 10); }
  return s;
}
async function openSearch() {
  if ($("#searchModal")) return; S.stats.searches++;
  const back = document.createElement("div"); back.className = "modal-back"; back.id = "searchModal";
  back.innerHTML = `<div class="modal search" role="dialog" aria-modal="true" aria-label="Search"><input id="q" type="search" placeholder="Search ${D.totals.notes.toLocaleString()} notes: try “decorator”, “yield”, “__init__”…" autocomplete="off" aria-label="Search notes"><ul id="results" role="listbox"></ul><div class="search-foot small muted"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div></div>`;
  document.body.appendChild(back); const q = $("#q", back), ul = $("#results", back); q.focus();
  let items = [], sel = 0, index = null;
  const paint = () => { ul.innerHTML = items.map((it, i) => `<li role="option" aria-selected="${i === sel}" data-href="${it.href}" class="${i === sel ? "sel" : ""}"><span class="r-ic">${it.ic}</span><span class="r-main"><b>${it.title}</b><small>${it.sub}</small></span></li>`).join("") || `<li class="none">No matches. Try another word.</li>`; ul.querySelector(".sel")?.scrollIntoView({ block: "nearest" }); };
  const update = () => {
    const raw = q.value.trim().toLowerCase(); sel = 0;
    if (!raw) { const last = S.last && D.notes[S.last]; items = [...(last ? [{ ic: "↩️", title: esc(last.t), sub: "Where you left off", href: `#/read/${S.last}` }] : []), ...PAGES.map(([ic, t, h]) => ({ ic, title: t, sub: "Go to", href: h }))]; return paint(); }
    if (!index) { ul.innerHTML = `<li class="none">Loading index…</li>`; return; }
    const words = raw.split(/\s+/);
    const hits = index.map(it => [score(it, words), it]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].t.length - b[1].t.length).slice(0, 40);
    const re = new RegExp(`(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
    items = hits.map(([, it]) => ({ ic: D.levels[it.l - 1]?.emoji || "📄", title: esc(it.t).replace(re, "<mark>$1</mark>"), sub: `${esc(D.topics[it.p]?.name || "")} · ${esc(it.d).slice(0, 90)}`, href: `#/read/${it.id}` }));
    paint();
  };
  loadSearch().then(i => { index = i; update(); }); update();
  const close = () => { back.remove(); removeEventListener("keydown", onKey, true); };
  const go = i => { const h = items[i]?.href; if (h) { close(); location.hash = h; } };
  const onKey = e => {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, items.length - 1); paint(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); paint(); }
    else if (e.key === "Enter") { e.preventDefault(); go(sel); }
  };
  addEventListener("keydown", onKey, true);
  q.addEventListener("input", update);
  ul.addEventListener("click", e => { const li = e.target.closest("li[data-href]"); if (li) { close(); location.hash = li.dataset.href; } });
  back.addEventListener("mousedown", e => { if (e.target === back) close(); });
}
$("#searchBtn").addEventListener("click", openSearch);
addEventListener("keydown", e => {
  if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !e.target.matches("input,textarea,[contenteditable]"))) { e.preventDefault(); openSearch(); }
});

// ---------- pomodoro ----------
const POMO = { focus: 25 * 60, rest: 5 * 60 }; let pomo = null, pomoT;
try { pomo = JSON.parse(localStorage.getItem("pyquest.pomo") || "null"); } catch { }
const pomoSave = () => { try { localStorage.setItem("pyquest.pomo", JSON.stringify(pomo)); } catch { } };
function pomoPaint() {
  const t = $("#pomoTxt"); if (!pomo?.end) { t.textContent = "Focus"; $("#pomoBtn").classList.remove("live"); return; }
  const left = Math.max(0, Math.round((pomo.end - Date.now()) / 1000)); t.textContent = `${pomo.mode === "focus" ? "" : "Break "}${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`; $("#pomoBtn").classList.add("live");
  if (left <= 0) {
    const wasFocus = pomo.mode === "focus"; pomo = null; pomoSave(); clearInterval(pomoT); pomoPaint(); beep("done", S.settings.sound); confetti(120);
    if (wasFocus) { S.stats.pomos++; addXP(15, "Focus session done"); touch(2); award("pomo"); toast("Focus session complete! Take a 5 minute break.", { icon: "🍅", ms: 6000 }); } else toast("Break's over. Ready for another round?", { icon: "⏰" });
  }
}
function pomoStart(mode) { pomo = { mode, end: Date.now() + POMO[mode] * 1000 }; pomoSave(); clearInterval(pomoT); pomoT = setInterval(pomoPaint, 500); pomoPaint(); }
function pomoPanel() {
  if ($("#pomoPanel")) return $("#pomoPanel").remove();
  const d = document.createElement("div"); d.id = "pomoPanel"; d.className = "pomo-panel card";
  d.innerHTML = `<h3>🍅 Focus timer</h3><p class="small muted">25 minutes of focus, then a 5 minute break. Finish a session for +15 XP.</p><div class="row"><button class="btn primary sm" data-m="focus">Start focus</button><button class="btn sm" data-m="rest">Start break</button>${pomo ? `<button class="btn sm" data-m="stop">Stop</button>` : ""}</div>`;
  document.body.appendChild(d);
  d.addEventListener("click", e => { const m = e.target.dataset.m; if (!m) return; if (m === "stop") { pomo = null; pomoSave(); pomoPaint(); } else pomoStart(m); d.remove(); });
  setTimeout(() => addEventListener("click", function h(e) { if (!d.contains(e.target) && e.target.closest("#pomoBtn") == null) { d.remove(); removeEventListener("click", h); } }), 0);
}
$("#pomoBtn").addEventListener("click", pomoPanel);
if (pomo?.end) { pomoT = setInterval(pomoPaint, 500); }

// ---------- konami ----------
const KON = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]; let ki = 0;
addEventListener("keydown", e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; ki = k === KON[ki] ? ki + 1 : (k === KON[0] ? 1 : 0); if (ki === KON.length) { ki = 0; snakeRain(); award("konami"); addXP(50, "Cheat code!"); toast("<b>import antigravity</b><small>The snakes have escaped.</small>", { icon: "🐍", ms: 5000 }); } });

// ---------- boot ----------
(async function boot() {
  applyTheme(); $("#logoPip").innerHTML = pip("idle", 38);
  try { await loadData(); }
  catch (e) {
    view.innerHTML = `<div class="empty">${pip("sad", 120)}<h2>Couldn't load the course data</h2><p class="muted">Python Quest needs to be served over HTTP (GitHub Pages, or <code>python -m http.server</code> in this folder). Opening <code>index.html</code> directly from disk won't work in most browsers.</p></div>`; return;
  }
  $("#searchLabel").textContent = `Search ${D.totals.notes.toLocaleString()} notes…`;
  paintTop(); pomoPaint(); addEventListener("hashchange", route); route();
})();
