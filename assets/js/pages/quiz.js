import { D, allTopics, levelById } from "../data.js";
import { S, save, addXP, touch, award, checkBadges } from "../store.js";
import { esc, $, $$, fetchJSON, shuffle, rng, todayKey, confetti, toast, beep, pip, plural } from "../util.js";
import { codeBlockHTML, wireCode } from "../md.js";
import { notFound } from "./browse.js";

const inline = s => marked.parseInline(String(s ?? ""));
const stars = pct => pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
async function loadTopicQuiz(n) {
  const t = D.topics[n]; if (!t?.quiz) return [];
  const q = await fetchJSON(t.quiz.path);
  return q.questions.map((x, i) => ({ ...x, key: `${n}:${i}`, topic: n }));
}
const loadMany = async ns => (await Promise.all(ns.map(loadTopicQuiz))).flat();
const topicsWithQuiz = () => allTopics().filter(t => t.quiz);

// ---------------- hub ----------------
export function renderHub(view) {
  const wrong = S.wrong.length, today = S.daily[todayKey()];
  const starsOf = n => { const b = S.quiz["t" + n]; return b ? "★".repeat(stars(b.best)) + "☆".repeat(3 - stars(b.best)) : "☆☆☆"; };
  view.innerHTML = `
  <div class="page-head"><h1>Quiz arena</h1><p class="lead">${D.totals.quizQuestions} questions. Every right answer is XP, every wrong one is a lesson. Pip is rooting for you.</p></div>
  <div class="grid g3 modes">
    <a class="card mode" href="#/quiz/daily"><span class="m-ic">📅</span><h3>Daily challenge</h3><p class="muted">3 mixed questions, new every day.</p><span class="chip ${today ? "extra" : ""}">${today ? `done ${today.score}/${today.total}` : "+30 XP"}</span></a>
    <a class="card mode" href="#/quiz/output"><span class="m-ic">🔮</span><h3>Predict the output</h3><p class="muted">Read the code. What does it print? Then run it to check.</p><span class="chip">10 questions</span></a>
    <a class="card mode" href="#/quiz/mix"><span class="m-ic">🎲</span><h3>Random mix</h3><p class="muted">10 questions from anywhere in the course.</p><span class="chip">surprise me</span></a>
    <a class="card mode ${wrong ? "" : "off"}" href="${wrong ? "#/quiz/review" : "javascript:void(0)"}"><span class="m-ic">🩹</span><h3>Fix my mistakes</h3><p class="muted">${wrong ? `${plural(wrong, "question")} you missed before.` : "Nothing to review yet. Miss a few, then come back!"}</p><span class="chip">${wrong}</span></a>
  </div>
  <h2 style="margin-top:36px">Boss battles</h2>
  <p class="muted">Ten questions drawn from a whole world. You have three hearts. Lose them all and the boss wins this round.</p>
  <div class="grid g3 bosses">${D.levels.map(l => { const b = S.quiz["l" + l.n]; return `
    <a class="card boss ${l.topics.some(t => t.quiz) ? "" : "off"}" href="${l.topics.some(t => t.quiz) ? `#/quiz/level/${l.n}` : "javascript:void(0)"}" style="--lc:${l.color}"><span class="m-ic">${l.emoji}</span><div><h3>${esc(l.world)}</h3><p class="small muted">Level ${l.n} boss</p></div><span class="stars">${b ? "★".repeat(stars(b.best)) + "☆".repeat(3 - stars(b.best)) : "☆☆☆"}</span></a>`; }).join("")}</div>
  <h2 style="margin-top:36px">Topic quizzes</h2>
  ${D.levels.map(l => `<details class="qlevel" ${l.n === 1 ? "open" : ""} style="--lc:${l.color}"><summary><span>${l.emoji}</span><b>${esc(l.world)}</b><span class="muted small">${plural(l.topics.filter(t => t.quiz).length, "quiz", "quizzes")}</span></summary>
    <div class="qlist">${l.topics.filter(t => t.quiz).map(t => `<a class="qrow" href="#/quiz/topic/${t.n}"><span>${esc(t.name)}</span><span class="muted small">${t.quiz.n} Qs</span><span class="stars">${starsOf(t.n)}</span></a>`).join("")}</div></details>`).join("")}`;
}

// ---------------- router entry ----------------
export async function renderQuiz(view, { mode, n }) {
  view.innerHTML = `<div class="skel" style="height:300px"></div>`;
  let cfg;
  if (mode === "topic") {
    const t = D.topics[n]; if (!t || !t.quiz) return notFound(view);
    cfg = { title: t.name, sub: `Level ${t.level.n} quiz`, qs: await loadTopicQuiz(n), hearts: 0, color: t.level.color, key: "t" + n, again: `#/quiz/topic/${n}`, back: `#/topic/${n}`, next: D.topics[n + 1]?.quiz ? `#/quiz/topic/${n + 1}` : null };
  } else if (mode === "level") {
    const l = levelById(n); if (!l) return notFound(view);
    const pool = await loadMany(l.topics.filter(t => t.quiz).map(t => t.n));
    cfg = { title: `${l.world} boss`, sub: "Boss battle · 3 hearts", qs: shuffle(pool).slice(0, 10), hearts: 3, color: l.color, key: "l" + l.n, boss: l.n, again: `#/quiz/level/${l.n}`, back: `#/level/${l.n}`, emoji: "🐉" };
  } else if (mode === "daily") {
    const r = rng("daily" + todayKey()), ts = shuffle(topicsWithQuiz().map(t => t.n), r).slice(0, 3);
    const pools = await Promise.all(ts.map(loadTopicQuiz));
    cfg = { title: "Daily challenge", sub: todayKey(), qs: pools.map(p => p[Math.floor(r() * p.length)]), hearts: 0, color: "var(--accent)", daily: true, again: "#/quiz/daily", back: "#/quiz" };
  } else if (mode === "output" || mode === "mix") {
    const pool = await loadMany(shuffle(topicsWithQuiz().map(t => t.n)).slice(0, 14));
    const qs = shuffle(mode === "output" ? pool.filter(q => q.kind === "output") : pool).slice(0, 10);
    cfg = { title: mode === "output" ? "Predict the output" : "Random mix", sub: "Mixed topics", qs, hearts: 0, color: "var(--blue)", again: `#/quiz/${mode}`, back: "#/quiz" };
  } else if (mode === "review") {
    const keys = S.wrong.slice(0, 20), tns = [...new Set(keys.map(k => +k.split(":")[0]))];
    const pool = await loadMany(tns); const m = new Map(pool.map(q => [q.key, q]));
    const qs = keys.map(k => m.get(k)).filter(Boolean);
    if (!qs.length) { view.innerHTML = `<div class="empty">${pip("happy", 120)}<h2>No mistakes to fix</h2><a class="btn primary" href="#/quiz">Back to the arena</a></div>`; return; }
    cfg = { title: "Fix my mistakes", sub: "Questions you missed", qs, hearts: 0, color: "var(--bad)", review: true, again: "#/quiz/review", back: "#/quiz" };
  } else return renderHub(view);
  if (!cfg.qs.length) { view.innerHTML = `<div class="empty">${pip("think", 120)}<h2>No questions here yet</h2><a class="btn primary" href="#/quiz">Back</a></div>`; return; }
  return play(view, cfg);
}

// ---------------- the game ----------------
function play(view, cfg) {
  const qs = cfg.qs; let i = 0, hearts = cfg.hearts, correct = 0, streak = 0, best = 0, xpGain = 0, locked = false; const missed = [];
  const keyHandler = e => {
    if (e.target.matches("input,textarea,[contenteditable]") || e.ctrlKey || e.metaKey) return;
    const k = e.key.toLowerCase(); const opts = $$(".opt", view);
    if (!locked && "1234abcd".includes(k) && k.length === 1) { const idx = "1234".includes(k) ? +k - 1 : "abcd".indexOf(k); opts[idx]?.click(); }
    else if (locked && (k === "enter" || k === " ")) { e.preventDefault(); $("#nextBtn", view)?.click(); }
  };
  addEventListener("keydown", keyHandler);

  function hud() { return `<div class="qhud" style="--lc:${cfg.color}"><a class="btn sm ghost" href="${cfg.back}" aria-label="Quit quiz">✕</a>
    <div class="bar grow"><i style="width:${i / qs.length * 100}%;--c:${cfg.color}"></i></div>
    ${cfg.hearts ? `<span class="hearts" aria-label="${hearts} hearts left">${"❤️".repeat(hearts)}${"🖤".repeat(cfg.hearts - hearts)}</span>` : ""}
    ${streak >= 2 ? `<span class="pill flame"><b>🔥 ${streak}</b></span>` : ""}<span class="muted small">${i + 1}/${qs.length}</span></div>`; }

  function ask() {
    locked = false; const q = qs[i];
    const order = shuffle(q.options.map((o, k) => ({ o, k }))); const ans = order.findIndex(x => x.k === q.answer);
    const mono = q.kind === "output";
    view.innerHTML = `${hud()}
    <div class="qcard card"><div class="row small muted"><span class="chip ${q.kind === "output" ? "function" : q.kind === "bug" ? "operator" : "concept"}">${q.kind === "output" ? "predict the output" : q.kind === "bug" ? "spot the bug" : "concept"}</span>${cfg.review || cfg.boss || cfg.daily ? `<span>${esc(D.topics[q.topic]?.name || "")}</span>` : ""}</div>
      <h2 class="qtext">${inline(q.q)}</h2>
      <div id="qcode">${q.code ? codeBlockHTML(q.code, "python", { runnable: false }) : ""}</div>
      <div class="opts" role="group" aria-label="Answers">${order.map((x, k) => `<button class="opt ${mono ? "mono" : ""}" data-k="${k}"><span class="letter">${"ABCD"[k]}</span><span class="otxt">${mono ? `<code>${esc(x.o)}</code>` : inline(x.o)}</span></button>`).join("")}</div>
      <div id="fb" aria-live="polite"></div></div>`;
    wireCode(view);
    $$(".opt", view).forEach(b => b.addEventListener("click", () => answer(+b.dataset.k, ans, q)));
  }

  function answer(k, ans, q) {
    if (locked) return; locked = true; const ok = k === ans;
    $$(".opt", view).forEach((b, idx) => { b.disabled = true; if (idx === ans) b.classList.add("right"); if (idx === k && !ok) b.classList.add("wrong"); });
    if (ok) { correct++; streak++; best = Math.max(best, streak); const g = 5 + Math.min(streak - 1, 4); xpGain += g; beep("ok", S.settings.sound); S.wrong = S.wrong.filter(x => x !== q.key); }
    else { streak = 0; if (hearts) hearts--; beep("bad", S.settings.sound); missed.push(q); if (!S.wrong.includes(q.key)) S.wrong.push(q.key); }
    if (q.code) { $("#qcode", view).innerHTML = codeBlockHTML(q.code, "python", { runnable: q.kind === "output" }); wireCode(view); }
    const over = cfg.hearts && hearts <= 0, last = i === qs.length - 1;
    $("#fb", view).innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><div class="fb-pip">${pip(ok ? "happy" : "sad", 76)}</div>
      <div><h3>${ok ? ["Nailed it!", "Correct!", "Yes!", "Exactly right!"][Math.floor(Math.random() * 4)] : ["Not quite.", "Close, but no.", "Oops - good one to learn from."][Math.floor(Math.random() * 3)]}${ok && streak >= 3 ? ` <span class="fire">🔥 ${streak} in a row</span>` : ""}</h3>
      <div class="explain">${inline(q.explain)}</div>${q.code ? `<p class="small muted">Tip: press <b>▶ Run</b> on the code to see it for yourself.</p>` : ""}</div></div>
      <div class="row end"><button class="btn ${ok ? "good" : "primary"} lg" id="nextBtn">${over ? "See result" : last ? "Finish" : "Next"} <kbd>Enter</kbd></button></div>`;
    $("#nextBtn", view).focus({ preventScroll: true }); $("#fb", view).scrollIntoView({ behavior: "smooth", block: "nearest" });
    $("#nextBtn", view).addEventListener("click", () => { i++; (over || i >= qs.length) ? finish(over) : ask(); });
    save();
  }

  function finish(defeated) {
    removeEventListener("keydown", keyHandler);
    const total = qs.length, pct = correct / total * 100, st = stars(pct); let bonus = 0, notes = [];
    touch(2);
    if (!cfg.review) {
      const prev = S.quiz[cfg.key] || { best: 0, attempts: 0 };
      S.quiz[cfg.key] = { best: Math.max(prev.best, pct), attempts: prev.attempts + 1, last: pct };
    }
    award("quiz");
    if (pct >= 70 && !defeated) { bonus += 20; notes.push("pass bonus +20"); }
    if (correct === total) { bonus += 20; notes.push("flawless +20"); award("perfect"); S.stats.perfect++; }
    if (cfg.boss && !defeated && pct >= 60) { bonus += 100; notes.push("boss defeated +100"); award("boss"); }
    if (cfg.daily && !S.daily[todayKey()]) { bonus += 30; notes.push("daily +30"); award("daily"); }
    if (cfg.daily) S.daily[todayKey()] = { score: correct, total };
    const gain = xpGain + bonus; if (gain) addXP(gain, cfg.title);
    checkBadges(); save();
    if (pct >= 70 && !defeated) { confetti(pct === 100 ? 300 : 160); beep("done", S.settings.sound); }
    const mood = defeated ? "sad" : pct >= 70 ? "happy" : pct >= 40 ? "think" : "sad";
    const msg = defeated ? "The boss wins this round. Review the notes and challenge it again!" : pct === 100 ? "Perfect score. Pip is bowing." : pct >= 70 ? "Great job! You clearly know your stuff." : pct >= 40 ? "Good start. Reread the tricky notes and try again." : "Tough one. Every expert has been here. Review and retry!";
    view.innerHTML = `<div class="results card">
      ${pip(mood, 140)}<h1>${defeated ? "Defeated!" : pct >= 70 ? "Quiz complete!" : "Keep going!"}</h1>
      <div class="stars big" aria-label="${st} of 3 stars">${[0, 1, 2].map(k => `<span class="${k < st ? "on" : ""}" style="animation-delay:${k * .25}s">★</span>`).join("")}</div>
      <p class="lead">${correct} / ${total} correct (${Math.round(pct)}%)</p><p class="muted">${msg}</p>
      <div class="row center-row"><span class="pill xp"><b>+${gain} XP</b></span>${best >= 3 ? `<span class="pill flame"><b>🔥 best streak ${best}</b></span>` : ""}</div>
      ${notes.length ? `<p class="small muted">${notes.join(" · ")}</p>` : ""}
      ${missed.length ? `<details class="missed"><summary>${plural(missed.length, "question")} to review</summary>${missed.map(q => `<div class="m-item"><b>${inline(q.q)}</b><div class="small muted">Answer: ${q.kind === "output" ? `<code>${esc(q.options[q.answer])}</code>` : inline(q.options[q.answer])}</div></div>`).join("")}</details>` : ""}
      <div class="row center-row" style="margin-top:20px"><a class="btn primary lg" href="${cfg.again}" onclick="setTimeout(()=>window.dispatchEvent(new HashChangeEvent('hashchange')),0)">↻ Play again</a>${cfg.next ? `<a class="btn blue lg" href="${cfg.next}">Next quiz →</a>` : ""}<a class="btn lg" href="${cfg.back}">Back</a></div></div>`;
  }
  ask();
  return () => removeEventListener("keydown", keyHandler);
}
