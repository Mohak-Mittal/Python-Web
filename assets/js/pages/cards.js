import { D, loadCards, levelById } from "../data.js";
import { S, save, addXP, touch, checkBadges } from "../store.js";
import { esc, $, $$, shuffle, confetti, beep, pip, plural } from "../util.js";

const INT = [0, 1, 3, 7, 16, 35]; const DAY = 864e5;
const inline = s => marked.parseInline(String(s ?? ""));
const isDue = c => { const st = S.cards[c.id]; return st && st.d <= Date.now(); };
const isNew = c => !S.cards[c.id];

export async function renderCardsHub(view) {
  const cards = await loadCards(); const due = cards.filter(isDue).length, fresh = cards.filter(isNew).length, known = cards.length - fresh;
  const book = cards.filter(c => S.bookmarks[c.id]).length;
  view.innerHTML = `<div class="page-head"><h1>Flashcards</h1><p class="lead">Every note becomes a card. Say the answer out loud, flip, and tell Pip honestly. Cards you miss come back sooner (spaced repetition).</p></div>
  <div class="grid g3 modes">
    <a class="card mode ${due ? "" : "off"}" href="${due ? "#/cards/due" : "javascript:void(0)"}"><span class="m-ic">⏰</span><h3>Due for review</h3><p class="muted">${due ? `${plural(due, "card")} are ready to revisit.` : "Nothing due. Learn some new cards!"}</p><span class="chip">${due}</span></a>
    <a class="card mode" href="#/cards/new"><span class="m-ic">✨</span><h3>New cards</h3><p class="muted">20 cards you haven't seen yet.</p><span class="chip">${fresh} unseen</span></a>
    <a class="card mode ${book ? "" : "off"}" href="${book ? "#/cards/bookmarked" : "javascript:void(0)"}"><span class="m-ic">🔖</span><h3>Bookmarked</h3><p class="muted">${book ? "Cards from notes you bookmarked." : "Bookmark notes while reading to build this deck."}</p><span class="chip">${book}</span></a>
  </div>
  <p class="muted small" style="margin-top:14px">${known} of ${cards.length} cards started.</p>
  <h2 style="margin-top:30px">Pick a world</h2>
  <div class="worlds">${D.levels.map(l => `<a class="world" href="#/cards/level/${l.n}" style="--lc:${l.color}"><span class="w-ic">${l.emoji}</span><span class="w-txt"><b>${esc(l.world)}</b><small>Level ${l.n}</small></span></a>`).join("")}</div>`;
}

export async function renderCards(view, { mode, n }) {
  const all = await loadCards(); let deck, title;
  if (mode === "topic") { deck = all.filter(c => c.p === +n); title = D.topics[n]?.name; }
  else if (mode === "level") { deck = all.filter(c => c.l === +n); title = levelById(n)?.world; }
  else if (mode === "due") { deck = all.filter(isDue); title = "Due for review"; }
  else if (mode === "bookmarked") { deck = all.filter(c => S.bookmarks[c.id]); title = "Bookmarked"; }
  else { deck = all.filter(isNew); title = "New cards"; }
  if (mode === "topic" || mode === "level" || mode === "new") { const dueFirst = deck.filter(isDue), fresh = deck.filter(isNew); deck = [...shuffle(dueFirst), ...shuffle(fresh)].slice(0, 20); }
  else deck = shuffle(deck).slice(0, 20);
  if (!deck.length) { view.innerHTML = `<div class="empty">${pip("happy", 120)}<h2>All caught up!</h2><p>No cards in this deck right now.</p><a class="btn primary" href="#/cards">Back to decks</a></div>`; return; }
  let i = 0, got = 0, flipped = false;
  const color = mode === "level" ? levelById(n).color : "var(--blue)";
  function show() {
    flipped = false; const c = deck[i], lv = levelById(c.l);
    view.innerHTML = `<div class="qhud" style="--lc:${color}"><a class="btn sm ghost" href="#/cards" aria-label="Quit">✕</a><div class="bar grow"><i style="width:${i / deck.length * 100}%;--c:${color}"></i></div><span class="muted small">${i + 1}/${deck.length}</span></div>
    <h2 class="center muted" style="font-size:1rem;margin:10px 0">${esc(title)}</h2>
    <div class="flashwrap"><button class="flash" id="flash" aria-label="Flip card"><span class="face front"><small>${lv.emoji} ${esc(D.topics[c.p].name)}</small><b>${esc(c.t)}</b><em>What is it? Tap or press Space to flip</em></span>
      <span class="face back"><small>${esc(c.t)}</small><span class="def">${inline(c.d)}</span><a class="btn sm" href="#/read/${c.id}">Open note</a></span></button></div>
    <div class="row center-row grade" id="grade" hidden><button class="btn lg" id="again">🔁 Again <kbd>1</kbd></button><button class="btn good lg" id="gotit">👍 Got it <kbd>2</kbd></button></div>`;
    $("#flash", view).addEventListener("click", flip);
    $("#again", view).addEventListener("click", () => grade(false)); $("#gotit", view).addEventListener("click", () => grade(true));
  }
  function flip() { flipped = !flipped; $("#flash", view)?.classList.toggle("flipped", flipped); if (flipped) $("#grade", view).hidden = false; }
  function grade(ok) {
    const c = deck[i], st = S.cards[c.id] || { b: 0 };
    st.b = ok ? Math.min(st.b + 1, INT.length - 1) : 0; st.d = Date.now() + INT[st.b] * DAY - (st.b ? 3600e3 : 0); S.cards[c.id] = st;
    S.stats.cardsSeen++; if (ok) { got++; beep("tick", S.settings.sound); } i++; save();
    i >= deck.length ? done() : show();
  }
  function done() {
    removeEventListener("keydown", key); touch(1.5); const xp = deck.length + (got === deck.length ? 10 : 0); addXP(xp, "Flashcards"); checkBadges();
    if (got >= deck.length * .7) confetti(140); beep("done", S.settings.sound);
    view.innerHTML = `<div class="results card">${pip(got >= deck.length * .7 ? "happy" : "think", 130)}<h1>Deck done!</h1><p class="lead">You knew ${got} of ${deck.length}.</p><p class="muted">Missed cards return tomorrow. Known ones come back after longer gaps.</p>
    <div class="row center-row"><a class="btn primary lg" href="#/cards/${mode}${n ? "/" + n : ""}" onclick="setTimeout(()=>window.dispatchEvent(new HashChangeEvent('hashchange')),0)">Another round</a><a class="btn lg" href="#/cards">All decks</a></div></div>`;
  }
  const key = e => {
    if (e.target.matches("input,textarea") || e.ctrlKey || e.metaKey) return;
    if (e.key === " " || e.key === "Enter") { if (!flipped) { e.preventDefault(); flip(); } }
    else if (flipped && (e.key === "1" || e.key === "ArrowLeft")) grade(false);
    else if (flipped && (e.key === "2" || e.key === "ArrowRight")) grade(true);
  };
  addEventListener("keydown", key); show();
  return () => removeEventListener("keydown", key);
}

export async function renderGlossary(view) {
  const cards = await loadCards();
  const key = t => t.toLowerCase().replace(/^[^a-z0-9]+/, "");
  const list = [...cards].sort((a, b) => key(a.t).localeCompare(key(b.t)));
  const letter = c => { const k = key(c.t)[0] || "#"; return /[a-z]/.test(k) ? k.toUpperCase() : "#"; };
  const letters = [...new Set(list.map(letter))];
  view.innerHTML = `<div class="page-head"><h1>Glossary</h1><p class="lead">${list.length} terms with one-line definitions. Click any term to read the full note.</p></div>
  <div class="filter sticky"><input id="gfilter" type="search" placeholder="Search terms or definitions…" aria-label="Search glossary" autocomplete="off"></div>
  <div class="letters">${letters.map(l => `<a href="javascript:void(0)" data-l="${l}">${l}</a>`).join("")}</div>
  <dl class="gloss" id="gloss">${list.map(c => `<div class="g-item" id="g-${esc(c.id)}" data-l="${letter(c)}" data-q="${esc((c.t + " " + c.d).toLowerCase())}"><dt><a href="#/read/${c.id}"><code>${esc(c.t)}</code></a><span class="muted small">${esc(D.topics[c.p]?.name || "")}</span></dt><dd>${inline(c.d)}</dd></div>`).join("")}</dl>
  <p class="empty" id="gnone" hidden>Nothing matches that. Try fewer letters.</p>`;
  const f = $("#gfilter", view);
  f.addEventListener("input", () => { const q = f.value.trim().toLowerCase(); let n = 0; $$(".g-item", view).forEach(el => { const m = !q || el.dataset.q.includes(q); el.hidden = !m; if (m) n++; }); $("#gnone", view).hidden = !!n; });
  $(".letters", view).addEventListener("click", e => { const a = e.target.closest("a[data-l]"); if (!a) return; f.value = ""; f.dispatchEvent(new Event("input")); $(`.g-item[data-l="${a.dataset.l}"]`, view)?.scrollIntoView({ behavior: "smooth", block: "start" }); });
}
