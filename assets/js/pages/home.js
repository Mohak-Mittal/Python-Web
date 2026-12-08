import { D, nextUp, totalProgress, levelProgress, topicOf } from "../data.js";
import { S, rankOf, doneToday, streakAlive } from "../store.js";
import { esc, ring, pip, todayKey, rng, fmtMin } from "../util.js";
import { codeBlockHTML, wireCode } from "../md.js";

export const FACTS = [
  "Python is named after Monty Python's Flying Circus, not the snake.",
  "Guido van Rossum began writing Python as a hobby project over the 1989 Christmas holidays.",
  "Type <code>import this</code> in a Python shell to read The Zen of Python.",
  "<code>import antigravity</code> opens an xkcd comic in your web browser. Yes, really.",
  "<code>True + True == 2</code>: bool is a subclass of int, so booleans are secretly numbers.",
  "<code>sorted()</code> and <code>list.sort()</code> use Timsort, an algorithm Tim Peters invented for Python in 2002.",
  "<code>0.1 + 0.2 == 0.3</code> is <code>False</code>. Blame binary floating point, not Python.",
  "<code>from __future__ import braces</code> raises <code>SyntaxError: not a chance</code>.",
  "Python has no <code>++</code> operator. Use <code>+= 1</code>.",
  "Dictionaries remember insertion order, guaranteed since Python 3.7.",
  "The walrus operator <code>:=</code> arrived in Python 3.8 and is named after how it looks sideways.",
  "In CPython the integers from -5 to 256 are pre-built and reused, so <code>a is b</code> can be <code>True</code> for small numbers.",
  "f-strings landed in Python 3.6, and <code>print</code> became a function in Python 3.0.",
  "Folders named <code>__pycache__</code> hold the compiled bytecode Python saves so imports start faster.",
  "Python 3.13 added an experimental free-threaded build that can run without the GIL.",
];
export const ZEN = ["Beautiful is better than ugly.", "Explicit is better than implicit.", "Simple is better than complex.", "Readability counts.", "Errors should never pass silently.", "In the face of ambiguity, refuse the temptation to guess.", "There should be one-- and preferably only one --obvious way to do it.", "Now is better than never.", "If the implementation is hard to explain, it's a bad idea.", "Namespaces are one honking great idea -- let's do more of those!"];

export function render(view) {
  const next = nextUp(), tp = totalProgress(), r = rankOf(), t = todayKey();
  const nid = next && D.notes[next], nt = next && topicOf(next);
  const daily = S.daily[t], goal = S.settings.goal, got = Math.min(doneToday(), goal);
  const fact = FACTS[Math.floor(rng(t)() * FACTS.length)];
  const zen = ZEN[Math.floor(Math.random() * ZEN.length)];
  const hello = `name = "Pythonista"\nfor i in range(3):\n    print(f"Hello, {name}! #{i + 1}")`;
  const started = tp.done > 0;
  view.innerHTML = `
  <section class="hero">
    <div class="hero-copy">
      <h1>Learn Python by <span class="hl">playing</span> with it.</h1>
      <p class="lead">${D.totals.notes.toLocaleString()} bite-sized notes across ${D.totals.levels} worlds - from your first <code>print()</code> to decorators, generators and type hints. Run every example, beat the quizzes, and keep your streak alive.</p>
      <div class="row">
        ${next ? `<a class="btn primary lg" href="#/read/${next}">${started ? "Continue learning" : "Start the quest"}</a>` : `<a class="btn primary lg" href="#/map">Pick a world</a>`}
        <a class="btn lg" href="#/map">Open the map</a>
      </div>
      ${next ? `<p class="small muted" style="margin-top:14px">${started ? "Up next" : "First stop"}: <b>${esc(nid.t)}</b> in ${esc(nt.name)}</p>` : ""}
    </div>
    <div class="hero-console card">
      <div class="console-head"><span class="dots"><i></i><i></i><i></i></span><b>Try it right now</b><span class="muted small">edit, then run</span></div>
      ${codeBlockHTML(hello, "python")}
      <div class="pip-says">${pip("happy", 84)}<p id="pipsays">Hi, I'm Pip! Press <b>Run</b> - this is real Python, running in your browser.</p></div>
    </div>
  </section>

  <section class="today grid g3">
    <div class="card today-card">
      <h3>${nid ? (started ? "Jump back in" : "Your first lesson") : "All notes learned!"}</h3>
      ${nid ? `<p class="muted">${esc(nt.level.emoji)} ${esc(nt.level.name)} › ${esc(nt.name)}</p><p class="big">${esc(nid.t)}</p><p class="small muted">${fmtMin(nid.m)} read</p><a class="btn blue" href="#/read/${next}">Open note</a>`
        : `<p>You finished the whole course. Legend.</p><a class="btn" href="#/me">See your trophies</a>`}
    </div>
    <div class="card today-card">
      <h3>Daily challenge</h3>
      ${daily ? `<p class="big">${daily.score}/${daily.total} <span class="muted small">today</span></p><p class="muted">Nice work. A fresh set arrives tomorrow.</p><a class="btn" href="#/quiz/daily">Play again for fun</a>`
        : `<p class="muted">Three mixed questions. A new set every day.</p><p class="big">+30 XP</p><a class="btn primary" href="#/quiz/daily">Take the challenge</a>`}
    </div>
    <div class="card today-card goal">
      <h3>Today's goal</h3>
      <div class="row">${ring(got / goal * 100, 84, got >= goal ? "var(--good)" : "var(--accent)", `${got}/${goal}`, 9)}
      <div><p class="big" style="margin:0">${got >= goal ? "Goal met 🎉" : `${goal - got} to go`}</p><p class="small muted" style="margin:0">study actions today</p></div></div>
      <div class="row small" style="margin-top:14px"><span class="pill flame"><b>🔥 ${streakAlive() ? S.streak.count : 0}</b><span class="dim">day streak</span></span><span class="pill">${r.emoji} <b>${r.name}</b></span></div>
    </div>
  </section>

  <section>
    <div class="sec-title"><h2>The ${D.totals.levels} worlds</h2><a href="#/map">See the map</a></div>
    <div class="worlds">${D.levels.map(l => { const p = levelProgress(l.n); return `
      <a class="world" href="#/level/${l.n}" style="--lc:${l.color}">
        ${ring(p.pct, 62, l.color, l.emoji, 6)}
        <span class="w-txt"><b>${esc(l.world)}</b><small>Level ${l.n} · ${esc(l.name)}</small><small class="muted">${p.done}/${p.total} notes</small></span>
      </a>`; }).join("")}</div>
  </section>

  <section class="grid g2 fun">
    <div class="card funfact"><h3>🐍 Did you know?</h3><p>${fact}</p></div>
    <div class="card zen"><h3>The Zen of Python</h3><p class="zenline">“${esc(zen)}”</p><p class="small muted">Tip: press <kbd>Ctrl</kbd>+<kbd>K</kbd> to search anything, or try the Konami code.</p></div>
  </section>`;
  wireCode(view);
  const says = view.querySelector("#pipsays");
  view.querySelector(".cb").addEventListener("click", e => { if (e.target.closest('[data-act="run"]')) says.innerHTML = "That's it - you just ran Python! Try changing <code>range(3)</code> with ✏️ Edit."; });
}
