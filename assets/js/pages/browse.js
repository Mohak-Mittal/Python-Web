import { D, levelById, levelProgress, topicProgress, nextUp, allTopics } from "../data.js";
import { S } from "../store.js";
import { esc, ring, fmtMin, plural, pip } from "../util.js";

const XS = [50, 27, 72, 30, 70, 28, 68, 33, 72, 30, 50];
export function renderMap(view) {
  const H = D.levels.length * 215 + 60, up = nextUp(), cur = up && D.topics[D.pos[up].t].level.n;
  const pts = D.levels.map((l, i) => [XS[i] ?? 50, 110 + i * 215]);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], my = (y0 + y1) / 2; d += ` C ${x0} ${my}, ${x1} ${my}, ${x1} ${y1}`; }
  view.innerHTML = `<div class="page-head"><h1>The world map</h1><p class="lead">${D.levels.length} worlds, one winding trail. Tap an island to explore - you can hop around in any order.</p></div>
  <div class="map" style="height:${H}px">
    <svg class="trail" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" vector-effect="non-scaling-stroke"/></svg>
    ${D.levels.map((l, i) => { const p = levelProgress(l.n), [x, y] = pts[i]; return `
      <a class="mapnode ${p.pct >= 100 ? "cleared" : ""} ${cur === l.n ? "here" : ""}" href="#/level/${l.n}" style="left:${x}%;top:${y}px;--lc:${l.color}">
        ${cur === l.n ? `<span class="here-tag">${pip("happy", 54)}<i>you are here</i></span>` : ""}
        ${ring(p.pct, 96, l.color, `<span class="mn-emoji">${p.pct >= 100 ? "🏆" : l.emoji}</span>`, 8)}
        <span class="mn-lbl"><b>${esc(l.world)}</b><small>Level ${l.n} · ${esc(l.name)}</small><small>${p.done}/${p.total} notes</small></span>
      </a>`; }).join("")}
  </div>`;
  if (cur) setTimeout(() => view.querySelector(".mapnode.here")?.scrollIntoView({ block: "center", behavior: "smooth" }), 80);
}

export function renderLevel(view, { n }) {
  const l = levelById(n); if (!l) return notFound(view);
  const p = levelProgress(l.n), prev = levelById(l.n - 1), nxt = levelById(l.n + 1);
  const ex = l.extras || {};
  view.style.setProperty("--lc", l.color);
  view.innerHTML = `
  <div class="crumbs"><a href="#/map">Map</a> › <span>Level ${l.n}</span></div>
  <header class="level-head" style="--lc:${l.color}">
    <div class="lh-emoji">${l.emoji}</div>
    <div class="lh-main">
      <h1>${esc(l.world)}</h1>
      <p class="lh-sub">Level ${l.n} · ${esc(l.name)}</p>
      <p>${esc(l.tagline)}</p>
      <div class="row small muted"><span>${plural(l.topics.length, "topic")}</span><span>${l.count} notes</span><span>about ${fmtMin(l.m)}</span></div>
      <div class="bar" style="margin:14px 0 6px"><i style="width:${p.pct}%;--c:${l.color}"></i></div>
      <div class="small muted">${p.done} of ${p.total} notes learned (${Math.round(p.pct)}%)</div>
    </div>
  </header>
  <div class="row" style="margin:20px 0 8px">
    ${l.topics.some(t => t.quiz) ? `<a class="btn primary" href="#/quiz/level/${l.n}">🐉 Boss battle</a>` : ""}
    ${ex.cheatsheet ? `<a class="btn" href="#/read/${ex.cheatsheet.id}">📋 Cheat sheet</a>` : ""}
    ${ex.project ? `<a class="btn" href="#/read/${ex.project.id}">🛠️ Level project</a>` : ""}
  </div>
  ${l.count === 0 ? `<div class="card flat soonbox">${pip("think", 70)}<div><h3>This world is still under construction</h3><p class="muted" style="margin:0">Pip is busy writing the ${l.soon} notes in here. Peek at the topic list below, and check back soon!</p></div></div>` : l.soon ? `<p class="small muted" style="margin-top:6px">🚧 ${l.soon} notes in this world are still being written.</p>` : ""}
  ${l.objectives?.length ? `<div class="card flat goals"><h3>By the end you can…</h3><ul>${l.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>` : ""}
  <h2 style="margin-top:34px">Topics</h2>
  <div class="grid g2 topics">${l.topics.map(t => { const tp = topicProgress(t.n); return `
    <a class="card topic-card" href="#/topic/${t.n}" style="--lc:${l.color}">
      ${ring(tp.pct, 58, l.color, tp.pct >= 100 ? "✓" : `${Math.round(tp.pct)}`, 6)}
      <div><h3>${esc(t.name)}</h3><p class="small muted">${esc((t.intro || "").slice(0, 130))}</p>
      <div class="row small muted"><span>${t.count ? `${t.count} notes` : "coming soon"}</span>${t.soon && t.count ? `<span>+${t.soon} soon</span>` : ""}${t.m ? `<span>${fmtMin(t.m)}</span>` : ""}${t.quiz ? `<span>🎯 ${t.quiz.n} questions</span>` : ""}</div></div>
    </a>`; }).join("")}</div>
  <nav class="pager">${prev ? `<a class="btn" href="#/level/${prev.n}">← ${esc(prev.world)}</a>` : "<span></span>"}${nxt ? `<a class="btn" href="#/level/${nxt.n}">${esc(nxt.world)} →</a>` : ""}</nav>`;
  return () => view.style.removeProperty("--lc");
}

export function renderTopic(view, { n }) {
  const t = D.topics[n]; if (!t) return notFound(view);
  const l = t.level, tp = topicProgress(n);
  const first = t.ids.find(i => !S.done[i]) || t.ids[0];
  if (!first) { /* nothing written yet */ }
  view.style.setProperty("--lc", l.color);
  const groups = t.groups.map((g, gi) => `
    <div class="note-group">
      ${g.name || gi > 0 ? `<h3 class="group-h">${esc(g.name || "More in this topic")}</h3>` : ""}
      <ol class="notelist">${g.notes.map(id => { const no = D.notes[id]; if (no.soon) return `<li data-q="${esc(no.t.toLowerCase())}"><div class="noterow soon"><span class="tick">🚧</span><span class="nt">${esc(no.t)}</span><span class="chip">coming soon</span></div></li>`; return `
        <li data-q="${esc(no.t.toLowerCase())}"><a class="noterow ${S.done[id] ? "done" : ""}" href="#/read/${id}">
          <span class="tick" aria-label="${S.done[id] ? "learned" : "not learned"}">${S.done[id] ? "✓" : ""}</span>
          <span class="nt">${esc(no.t)}</span><span class="chip ${no.ty}">${no.ty}</span><span class="nm muted">${no.m} min</span>${S.bookmarks[id] ? "<span title='Bookmarked'>🔖</span>" : ""}
        </a></li>`; }).join("")}</ol>
    </div>`).join("");
  view.innerHTML = `
  <div class="crumbs"><a href="#/map">Map</a> › <a href="#/level/${l.n}">${esc(l.world)}</a> › <span>${esc(t.name)}</span></div>
  <header class="topic-head" style="--lc:${l.color}">
    <div>${ring(tp.pct, 92, l.color, tp.pct >= 100 ? "🏅" : `${Math.round(tp.pct)}%`, 8)}</div>
    <div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.intro)}</p>
    <div class="row small muted"><span>${l.emoji} Level ${l.n}</span><span>${t.count} notes${t.soon ? ` (+${t.soon} coming soon)` : ""}</span>${t.m ? `<span>${fmtMin(t.m)}</span>` : ""}<span>${tp.done} learned</span></div></div>
  </header>
  <div class="row" style="margin:20px 0">
    ${first ? `<a class="btn primary" href="#/read/${first}">${tp.done ? "Continue" : "Start topic"}</a>` : `<span class="chip">🚧 notes coming soon</span>`}
    ${t.quiz ? `<a class="btn blue" href="#/quiz/topic/${t.n}">🎯 Quiz (${t.quiz.n})</a>` : ""}
    ${t.count ? `<a class="btn" href="#/cards/topic/${t.n}">🃏 Flashcards</a>` : ""}
  </div>
  <div class="filter"><input id="tfilter" type="search" placeholder="Filter ${t.all.length} notes…" aria-label="Filter notes in this topic" autocomplete="off"></div>
  <div id="notes">${groups}</div><p id="nomatch" class="empty" hidden>No notes match. Try a shorter word.</p>`;
  const f = view.querySelector("#tfilter");
  f.addEventListener("input", () => {
    const q = f.value.trim().toLowerCase(); let any = 0;
    view.querySelectorAll(".notelist li").forEach(li => { const m = !q || li.dataset.q.includes(q); li.hidden = !m; if (m) any++; });
    view.querySelectorAll(".note-group").forEach(g => g.hidden = ![...g.querySelectorAll("li")].some(li => !li.hidden));
    view.querySelector("#nomatch").hidden = !!any;
  });
  return () => view.style.removeProperty("--lc");
}
export function notFound(view) { view.innerHTML = `<div class="empty">${pip("sad", 120)}<h2>Hmm, nothing here</h2><p>That page doesn't exist (yet).</p><a class="btn primary" href="#/">Back home</a></div>`; }
