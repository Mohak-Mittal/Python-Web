import { S, save, touch } from "../store.js";
import { esc, $, debounce, toast, pip } from "../util.js";
import { run, stop } from "../runner.js";

const EX = {
  "Hello, Pythonista": `name = input("What's your name? ")\nprint(f"Hello, {name}! Welcome to Python.")`,
  "FizzBuzz": `for n in range(1, 21):\n    if n % 15 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)`,
  "List comprehension": `squares = [n * n for n in range(1, 11) if n % 2 == 0]\nprint(squares)\n\nwords = ["python", "is", "fun"]\nprint({w: len(w) for w in words})`,
  "Class & dunder": `class Pet:\n    def __init__(self, name, tricks=None):\n        self.name = name\n        self.tricks = tricks or []\n\n    def __repr__(self):\n        return f"Pet({self.name!r}, tricks={self.tricks})"\n\n    def __len__(self):\n        return len(self.tricks)\n\nrex = Pet("Rex", ["sit", "roll"])\nprint(rex, len(rex))`,
  "Generator": `def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n    yield "Liftoff!"\n\nfor step in countdown(5):\n    print(step)`,
  "Decorator": `import functools\n\ndef shout(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs).upper() + "!"\n    return wrapper\n\n@shout\ndef greet(name):\n    return f"hello {name}"\n\nprint(greet("pip"))`,
  "Dataclass": `from dataclasses import dataclass, field\n\n@dataclass(order=True)\nclass Player:\n    score: int\n    name: str = field(compare=False)\n\nteam = [Player(30, "Ada"), Player(50, "Linus"), Player(40, "Grace")]\nprint(sorted(team, reverse=True)[0])`,
  "match-case": `def describe(x):\n    match x:\n        case 0:\n            return "zero"\n        case [a, b]:\n            return f"pair {a},{b}"\n        case {"name": n}:\n            return f"named {n}"\n        case str() as s:\n            return f"text {s!r}"\n        case _:\n            return "something else"\n\nfor v in (0, [1, 2], {"name": "Pip"}, "hi", 3.5):\n    print(describe(v))`,
  "JSON round-trip": `import json\n\ndata = {"name": "Pip", "level": 7, "badges": ["🔥", "🐍"]}\ntext = json.dumps(data, indent=2, ensure_ascii=False)\nprint(text)\nprint(json.loads(text) == data)`,
  "Async": `import asyncio\n\nasync def brew(name, secs):\n    await asyncio.sleep(secs)\n    print(f"{name} is ready")\n\nasync def main():\n    await asyncio.gather(brew("tea", .2), brew("coffee", .1))\n\nasyncio.run(main())`,
};
const enc = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const dec = s => { try { return decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))); } catch { return null; } };

export function render(view, { code }) {
  const start = (code && dec(code)) || S.playCode || EX["Hello, Pythonista"];
  view.innerHTML = `<div class="page-head"><h1>Playground</h1><p class="lead">A blank page and a real Python. Break things, fix them, and share what you make.</p></div>
  <div class="play">
    <div class="play-bar row"><label class="sr" for="exSel">Examples</label><select id="exSel" class="select"><option value="">Load an example…</option>${Object.keys(EX).map(k => `<option>${esc(k)}</option>`).join("")}</select>
      <span class="spacer"></span><button class="btn sm" id="shareBtn">🔗 Share</button><button class="btn sm" id="clearBtn">🧹 Clear output</button>
      <button class="btn primary" id="runBtn">▶ Run <kbd>Ctrl</kbd>+<kbd>Enter</kbd></button></div>
    <div class="editor"><pre class="ed-hl" aria-hidden="true"><code class="hljs language-python"></code></pre><textarea class="ed-ta" id="ed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python code editor"></textarea></div>
    <label class="cb-in" style="margin-top:12px"><span>Input for <code>input()</code> <small>(one line per call)</small></span><textarea id="stdin" rows="2" spellcheck="false"></textarea></label>
    <div class="out-head row"><b>Output</b><span class="muted small" id="pstatus" aria-live="polite"></span></div>
    <pre class="cb-out play-out" id="pout" aria-live="polite">Press Run to see output here.</pre>
  </div>`;
  const ed = $("#ed", view), hl = $(".ed-hl code", view), out = $("#pout", view), status = $("#pstatus", view), runBtn = $("#runBtn", view);
  const paint = () => { const v = ed.value; hl.innerHTML = hljs.highlight(v + (v.endsWith("\n") ? " " : ""), { language: "python", ignoreIllegals: true }).value; $(".ed-hl", view).scrollTop = ed.scrollTop; $(".ed-hl", view).scrollLeft = ed.scrollLeft; };
  const persist = debounce(() => { S.playCode = ed.value; save(); }, 600);
  ed.value = start; paint();
  if (start === EX["Hello, Pythonista"]) $("#stdin", view).value = "Pip";
  ed.addEventListener("input", () => { paint(); persist(); });
  ed.addEventListener("scroll", () => { const h = $(".ed-hl", view); h.scrollTop = ed.scrollTop; h.scrollLeft = ed.scrollLeft; });
  ed.addEventListener("keydown", e => {
    if (e.key === "Tab") { e.preventDefault(); document.execCommand("insertText", false, "    "); }
    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {   // keep indentation
      const pos = ed.selectionStart, line = ed.value.slice(0, pos).split("\n").pop(); const ind = line.match(/^\s*/)[0] + (/:\s*$/.test(line) ? "    " : "");
      if (ind) { e.preventDefault(); document.execCommand("insertText", false, "\n" + ind); }
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); go(); }
  });
  let running = false;
  async function go() {
    if (running) return stop();
    const code = ed.value, wantsIn = /\binput\s*\(/.test(code);
    if (wantsIn && !$("#stdin", view).value.trim()) { status.textContent = "This program calls input(): type its input in the box above, then Run."; $("#stdin", view).focus(); return; }
    running = true; runBtn.textContent = "⏹ Stop"; out.innerHTML = ""; status.textContent = "";
    await run(code, { stdin: $("#stdin", view).value, onStatus: t => status.textContent = t, onOut: (t, err) => { const sp = document.createElement("span"); if (err) sp.className = "err"; sp.textContent = t; out.appendChild(sp); status.textContent = ""; } });
    running = false; runBtn.innerHTML = "▶ Run <kbd>Ctrl</kbd>+<kbd>Enter</kbd>"; if (!out.textContent.trim()) out.textContent = "(no output)";
  }
  runBtn.addEventListener("click", go);
  $("#clearBtn", view).addEventListener("click", () => { out.textContent = ""; });
  $("#exSel", view).addEventListener("change", e => { const v = EX[e.target.value]; if (v) { ed.value = v; paint(); persist(); out.textContent = "Press Run to see output here."; $("#stdin", view).value = e.target.value.startsWith("Hello") ? "Pip" : ""; } e.target.value = ""; });
  $("#shareBtn", view).addEventListener("click", async () => {
    const url = `${location.origin}${location.pathname}#/play/${enc(ed.value)}`;
    try { await navigator.clipboard.writeText(url); toast("Link copied. Anyone who opens it gets your code.", { icon: "🔗" }); } catch { prompt("Copy this link:", url); }
  });
  return () => { stop(); };
}
