import { D, neighbours, topicProgress, levelProgress, levelById } from "../data.js";
import { S, save, addXP, touch, award, checkBadges } from "../store.js";
import { esc, $, $$, fetchText, debounce, confetti, toast, beep, pip, fmtMin } from "../util.js";
import { renderMarkdown } from "../md.js";
import { notFound } from "./browse.js";

export function setDone(id, v) {
  S.cleared ||= {};
  if (v && !S.done[id]) {
    S.done[id] = Date.now(); addXP(20, "Note learned"); touch(1); checkBadges();
    const p = D.pos[id]; if (!p) return;
    const t = D.topics[p.t], tp = topicProgress(t.n);
    if (tp.pct >= 100 && !S.cleared["t" + t.n]) { S.cleared["t" + t.n] = 1; award("topic"); setTimeout(() => { addXP(100, `Topic cleared: ${t.name}`); confetti(260); beep("done", S.settings.sound); }, 900); }
    const lp = levelProgress(t.level.n);
    if (lp.pct >= 100 && !S.cleared["l" + t.level.n]) { S.cleared["l" + t.level.n] = 1; award("level"); setTimeout(() => { addXP(300, `World cleared: ${t.level.world}`); confetti(400); }, 2200); }
  } else if (!v) delete S.done[id];
  save();
}

export async function render(view, { id }) {
  const meta = D.notes[id];
  if (!meta) return notFound(view);
  view.classList.add("wide-reader");
  if (meta.soon) { const tp = D.topics[D.soon[id]]; view.innerHTML = `<div class="empty">${pip("think", 130)}<h2>${esc(meta.t)}</h2><p>🚧 This note is still being written.</p><a class="btn primary" href="#/topic/${tp.n}">Back to ${esc(tp.name)}</a></div>`; return; }
  const isStudy = D.pos[id] != null, nb = neighbours(id);
  const topic = nb.topic, lvl = topic?.level || (meta.l ? levelById(meta.l) : null);
  if (isStudy) { S.last = id; save(); }
  document.title = `${meta.t} · Python Quest`;
  view.innerHTML = `<div class="reader-skel"><div class="skel" style="height:34px;width:40%"></div><div class="skel" style="height:260px;margin-top:20px"></div></div>`;
  let text;
  try { text = await fetchText(`content/${id}.md`); } catch { view.innerHTML = `<div class="empty">${pip("sad", 110)}<h2>Couldn't load this note</h2><p>Check your connection and refresh.</p></div>`; return; }
  const prose = renderMarkdown(text);
  const bm = () => S.bookmarks[id] ? "🔖 Bookmarked" : "🔖 Bookmark";
  view.innerHTML = `
    <div class="readbar"><i id="readprog"></i></div>
    <div class="reader-layout">
      <article class="reader" ${lvl ? `style="--lc:${lvl.color}"` : ""}>
        <div class="crumbs">${lvl && isStudy ? `<a href="#/map">Map</a> › <a href="#/level/${lvl.n}">${esc(lvl.world)}</a> › <a href="#/topic/${topic.n}">${esc(topic.name)}</a>` : lvl ? `<a href="#/level/${lvl.n}">${esc(lvl.world)}</a> › Extras` : `<a href="#/">Home</a>`}</div>
        <header class="note-head">
          <h1>${esc(meta.t)}</h1>
          <div class="row small"><span class="chip ${meta.ty}">${meta.ty === "extra" ? "bonus" : meta.ty}</span>${lvl ? `<span class="chip">${lvl.emoji} Level ${lvl.n}</span>` : ""}<span class="muted">${fmtMin(meta.m)} read</span>
          ${isStudy ? `<button class="btn sm ghost" id="bmBtn">${bm()}</button>` : ""}</div>
        </header>
        <div id="proseHost"></div>
        ${isStudy ? `<div class="learned card" id="learnedBox"></div>
        <nav class="pager big">${nb.prev ? `<a class="btn" href="#/read/${nb.prev}" rel="prev">← <span>${esc(D.notes[nb.prev].t)}</span></a>` : "<span></span>"}${nb.next ? `<a class="btn blue" href="#/read/${nb.next}" rel="next"><span>${esc(D.notes[nb.next].t)}</span> →</a>` : ""}</nav>
        ${topic.ids.at(-1) === id && topic.quiz ? `<div class="card quiz-cta"><div>${pip("wow", 70)}</div><div><h3>You reached the end of ${esc(topic.name)}!</h3><p class="muted">Lock it in with a ${topic.quiz.n}-question quiz.</p><a class="btn primary" href="#/quiz/topic/${topic.n}">🎯 Take the quiz</a></div></div>` : ""}`
        : `<nav class="pager big"><a class="btn" href="${lvl ? `#/level/${lvl.n}` : "#/"}">← Back</a></nav>`}
      </article>
      <aside class="toc" aria-label="On this page"><h4>On this page</h4><ol id="tocList"></ol>
        <div class="tip small muted"><kbd>←</kbd> <kbd>→</kbd> prev / next${isStudy ? `<br><kbd>M</kbd> mark learned · <kbd>B</kbd> bookmark` : ""}</div></aside>
    </div>`;
  $("#proseHost", view).appendChild(prose);

  // ---- personal notes widget (replaces the old "My personal notes" section) ----
  if (isStudy) {
    const w = document.createElement("section"); w.className = "sec mynotes"; w.id = "sec-notes";
    w.innerHTML = `<h2 class="sec-h" tabindex="0" role="button" aria-expanded="true"><span class="sec-ic">📝</span><span>My notes</span><span class="sec-caret">▾</span></h2><div class="sec-body"><textarea id="myNote" rows="4" placeholder="Write it in your own words. Saved automatically in this browser."></textarea><p class="small muted" id="noteSaved"></p></div>`;
    const mastery = $("#sec-12", prose); mastery ? prose.insertBefore(w, mastery) : prose.appendChild(w);
    w.querySelector(".sec-h").addEventListener("click", () => w.classList.toggle("closed"));
    const ta = $("#myNote", w); ta.value = S.notes[id] || "";
    const saveNote = debounce(() => { if (ta.value.trim()) { S.notes[id] = ta.value; award("note"); } else delete S.notes[id]; save(); $("#noteSaved", w).textContent = "Saved ✓"; }, 500);
    ta.addEventListener("input", () => { $("#noteSaved", w).textContent = "…"; saveNote(); });
  }

  // ---- mastery checklist ----
  const boxes = $$("#sec-12 input[type=checkbox]", prose);
  const saved = S.checks[id] || [];
  boxes.forEach((b, i) => { b.disabled = false; b.checked = !!saved[i]; b.addEventListener("change", () => {
    S.checks[id] = boxes.map(x => x.checked); save();
    if (isStudy && boxes.every(x => x.checked)) { setDone(id, true); paintLearned(); beep("ok", S.settings.sound); confetti(90, { x: .5, y: .75 }); }
  }); });

  // ---- learned box ----
  function paintLearned() {
    const box = $("#learnedBox", view); if (!box) return; const done = !!S.done[id];
    box.classList.toggle("is-done", done);
    box.innerHTML = done
      ? `<div>${pip("happy", 64)}</div><div><h3>Learned! ✓</h3><p class="muted small">Come back for review any time. Flashcards will quiz you on it.</p></div><button class="btn sm" id="undoBtn">Undo</button>`
      : `<div>${pip("idle", 64)}</div><div><h3>Got it?</h3><p class="muted small">Mark this note as learned to earn <b>+20 XP</b>.</p></div><button class="btn good" id="learnBtn">✓ Mark as learned</button>`;
    $("#learnBtn", box)?.addEventListener("click", e => { setDone(id, true); const r = e.target.getBoundingClientRect(); confetti(110, { x: r.left / innerWidth + .05, y: r.top / innerHeight }); beep("ok", S.settings.sound); paintLearned(); });
    $("#undoBtn", box)?.addEventListener("click", () => { setDone(id, false); paintLearned(); });
  }
  paintLearned();

  // ---- bookmark ----
  $("#bmBtn", view)?.addEventListener("click", e => { S.bookmarks[id] ? delete S.bookmarks[id] : S.bookmarks[id] = Date.now(); save(); e.target.textContent = bm(); });

  // ---- TOC + reading progress ----
  const secs = $$(".sec", prose);
  $("#tocList", view).innerHTML = secs.map(s => `<li><a href="javascript:void(0)" data-t="${s.id}">${esc($(".sec-h span:nth-child(2)", s).textContent)}</a></li>`).join("");
  $("#tocList", view).addEventListener("click", e => { const a = e.target.closest("a[data-t]"); if (!a) return; const s = document.getElementById(a.dataset.t); s.classList.remove("closed"); s.scrollIntoView({ behavior: "smooth", block: "start" }); });
  const links = $$("#tocList a", view);
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(l => l.classList.toggle("on", l.dataset.t === en.target.id)); }), { rootMargin: "-20% 0px -70% 0px" });
  secs.forEach(s => io.observe(s));
  const prog = $("#readprog", view);
  const onScroll = () => { const h = document.documentElement; prog.style.width = Math.min(100, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%"; };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---- keyboard ----
  const key = e => {
    if (e.target.matches("input,textarea,[contenteditable]") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowRight" && nb.next) location.hash = `#/read/${nb.next}`;
    if (e.key === "ArrowLeft" && nb.prev) location.hash = `#/read/${nb.prev}`;
    if (isStudy && e.key.toLowerCase() === "m") { setDone(id, !S.done[id]); paintLearned(); }
    if (isStudy && e.key.toLowerCase() === "b") $("#bmBtn", view)?.click();
  };
  addEventListener("keydown", key);
  return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", key); io.disconnect(); view.classList.remove("wide-reader"); document.title = "Python Quest — learn Python by playing"; };
}
