import { D, totalProgress, levelProgress, allTopics, topicProgress } from "../data.js";
import { S, save, rankOf, RANKS, BADGES, exportData, importData, reset, streakAlive } from "../store.js";
import { esc, $, $$, ring, pip, todayKey, plural, toast } from "../util.js";

function heatmap() {
  const weeks = 18, cells = []; const end = new Date(); end.setHours(0, 0, 0, 0);
  const start = new Date(end); start.setDate(start.getDate() - (weeks * 7 - 1) - ((end.getDay() + 6) % 7 === 0 ? 0 : 0));
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));       // align to Monday
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) { const k = todayKey(d), v = S.activity[k] || 0; cells.push(`<i class="hm l${v === 0 ? 0 : v < 2 ? 1 : v < 5 ? 2 : v < 10 ? 3 : 4}" title="${k}: ${Math.round(v)} study actions"></i>`); }
  return `<div class="heat" role="img" aria-label="Study activity over the last ${weeks} weeks">${cells.join("")}</div>`;
}

export function render(view) {
  const r = rankOf(), tp = totalProgress(), topics = allTopics();
  const cleared = topics.filter(t => topicProgress(t.n).pct >= 100).length;
  const qv = Object.entries(S.quiz).filter(([k]) => k.startsWith("t")), avg = qv.length ? Math.round(qv.reduce((a, [, v]) => a + v.best, 0) / qv.length) : 0;
  const bks = Object.keys(S.bookmarks).filter(id => D.notes[id]), nts = Object.keys(S.notes).filter(id => D.notes[id]);
  const earned = BADGES.filter(b => S.badges[b.id]).length;
  view.innerHTML = `
  <div class="page-head"><h1>Your trophy room</h1></div>
  <section class="card rank-card">
    <div class="rk-pip">${pip(r.pct > 50 ? "happy" : "idle", 130)}</div>
    <div class="rk-main"><p class="muted small" style="margin:0">Current rank</p><h2 style="font-size:2rem;margin:0">${r.emoji} ${r.name}</h2>
      <div class="bar" style="margin:14px 0 6px"><i style="width:${r.pct}%;--c:var(--accent)"></i></div>
      <p class="small muted">${S.xp.toLocaleString()} XP${r.next ? ` · ${(r.next.xp - S.xp).toLocaleString()} XP to <b>${r.next.name}</b> ${r.next.emoji}` : " · maximum rank reached!"}</p></div>
  </section>
  <section class="grid g3 stats">
    ${[["📗", `${tp.done}/${tp.total}`, "notes learned"], ["🏅", `${cleared}/${topics.length}`, "topics cleared"], ["🔥", streakAlive() ? S.streak.count : 0, `day streak (best ${S.streak.best})`], ["🎯", qv.length ? avg + "%" : "-", "average quiz best"], ["🃏", S.stats.cardsSeen, "cards reviewed"], ["▶️", S.stats.runs, "code runs"]]
      .map(([i, v, l]) => `<div class="card stat"><span class="s-ic">${i}</span><b>${v}</b><span class="muted small">${l}</span></div>`).join("")}
  </section>
  <section><h2>Activity</h2><div class="card flat">${heatmap()}<p class="small muted" style="margin:10px 0 0">Each square is a day (last 18 weeks). Darker means more studying.</p></div></section>
  <section><h2>Worlds</h2><div class="grid g3">${D.levels.map(l => { const p = levelProgress(l.n); return `<a class="card world-prog" href="#/level/${l.n}" style="--lc:${l.color}">${ring(p.pct, 56, l.color, l.emoji, 6)}<div><b>${esc(l.world)}</b><div class="small muted">${p.done}/${p.total} notes</div></div></a>`; }).join("")}</div></section>
  <section><h2>Badges <span class="muted small">${earned}/${BADGES.length}</span></h2><div class="badges">${BADGES.map(b => `<div class="badge ${S.badges[b.id] ? "got" : ""}" title="${esc(b.d)}"><span>${b.e}</span><b>${esc(b.n)}</b><small>${esc(b.d)}</small></div>`).join("")}</div></section>
  <section><h2>Ranks</h2><div class="rank-path">${RANKS.map((x, i) => `<span class="rk ${i <= r.i ? "got" : ""}" title="${x.xp} XP"><i>${x.emoji}</i><small>${x.name}</small></span>`).join("")}</div></section>
  ${bks.length ? `<section><h2>🔖 Bookmarks</h2><ul class="linklist">${bks.map(id => `<li><a href="#/read/${id}">${esc(D.notes[id].t)}</a></li>`).join("")}</ul></section>` : ""}
  ${nts.length ? `<section><h2>📝 My notes</h2><ul class="linklist">${nts.map(id => `<li><a href="#/read/${id}">${esc(D.notes[id].t)}</a><span class="muted small"> - ${esc(S.notes[id].slice(0, 90))}</span></li>`).join("")}</ul></section>` : ""}
  <section><h2>Settings</h2><div class="card settings">
    <label>Theme <select id="setTheme" class="select"><option value="dark">Midnight (dark)</option><option value="light">Lavender (light)</option></select></label>
    <label>Reading text size <input id="setSize" type="range" min="15" max="22" step="1" value="${S.settings.size}"><output>${S.settings.size}px</output></label>
    <label>Daily goal <select id="setGoal" class="select">${[1, 2, 3, 5, 8].map(n => `<option value="${n}" ${S.settings.goal === n ? "selected" : ""}>${plural(n, "study action")}</option>`).join("")}</select></label>
    <label class="chk"><input id="setSound" type="checkbox" ${S.settings.sound ? "checked" : ""}> Sound effects</label>
  </div></section>
  <section><h2>Your data</h2><div class="card settings"><p class="muted small">Progress lives only in this browser. Export a backup to move it to another device.</p>
    <div class="row"><button class="btn sm" id="exp">⬇ Export backup</button><label class="btn sm" for="imp">⬆ Import backup</label><input id="imp" type="file" accept="application/json" hidden><button class="btn sm" id="rst" style="--e:var(--bad)">Reset everything</button></div></div></section>`;
  $("#setTheme", view).value = S.settings.theme;
  $("#setTheme", view).addEventListener("change", e => { S.settings.theme = e.target.value; save(); document.documentElement.dataset.theme = e.target.value; });
  $("#setSize", view).addEventListener("input", e => { S.settings.size = +e.target.value; e.target.nextElementSibling.textContent = e.target.value + "px"; document.documentElement.style.setProperty("--prose-size", e.target.value + "px"); save(); });
  $("#setGoal", view).addEventListener("change", e => { S.settings.goal = +e.target.value; save(); });
  $("#setSound", view).addEventListener("change", e => { S.settings.sound = e.target.checked; save(); });
  $("#exp", view).addEventListener("click", () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([exportData()], { type: "application/json" })); a.download = `python-quest-backup-${todayKey()}.json`; a.click(); });
  $("#imp", view).addEventListener("change", async e => { try { importData(await e.target.files[0].text()); toast("Backup restored.", { icon: "✅" }); render(view); } catch (err) { toast("That file isn't a valid backup.", { icon: "⚠️" }); } });
  $("#rst", view).addEventListener("click", () => { if (confirm("Erase all progress, notes and badges on this browser? This cannot be undone.")) { reset(); document.documentElement.dataset.theme = "dark"; render(view); toast("Fresh start. Hello again!", { icon: "🥚" }); } });
}
