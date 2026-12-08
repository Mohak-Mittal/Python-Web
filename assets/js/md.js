// Markdown -> enhanced DOM: section cards, callouts, runnable code blocks.
import { esc, $, $$ } from "./util.js";
import { run, stop, NEEDS_LOCAL } from "./runner.js";

const SECTION_ICON = { 1: "💡", 2: "🎯", 3: "🧭", 4: "⚙️", 5: "📐", 6: "📦", 7: "🧪", 8: "⚠️", 9: "🕳️", 10: "🔗", 12: "✅" };
const CALLOUT = { "💡": "tip", "⚠️": "warn", "🧠": "remember", "🎯": "real", "🐍": "fun", "🚧": "warn" };

const highlight = (code, lang) => {
  try { if (lang && hljs.getLanguage(lang)) return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value; } catch { }
  return esc(code);
};
const LANG_ALIAS = { py: "python", sh: "bash", shell: "bash", console: "bash", ps1: "powershell", cmd: "dos", text: "plaintext", output: "plaintext", txt: "plaintext" };

export function codeBlockHTML(code, lang = "python", { runnable } = {}) {
  lang = LANG_ALIAS[lang] || lang || "plaintext";
  const isPy = lang === "python";
  const repl = isPy && /^\s*>>> /m.test(code);
  const local = isPy && NEEDS_LOCAL.test(code);
  const canRun = runnable ?? (isPy && !repl && !local);
  const expected = lang === "plaintext";
  const label = expected ? "output" : lang;
  return `<div class="cb ${expected ? "cb-expected" : ""}" data-lang="${esc(lang)}">
    <div class="cb-bar"><span class="cb-lang">${expected ? "▸ expected output" : esc(label)}</span><span class="cb-actions">
      ${canRun ? `<button class="cb-btn" data-act="edit" title="Edit this code">✏️ Edit</button><button class="cb-btn" data-act="reset" hidden>↺ Reset</button>` : ""}
      <button class="cb-btn" data-act="copy" title="Copy to clipboard">📋 Copy</button>
      ${canRun ? `<button class="cb-btn cb-run" data-act="run">▶ Run</button>` : ""}
      ${local ? `<span class="cb-local" title="Browsers can't start threads, processes or sockets - copy this one and run it on your own machine">💻 run locally</span>` : ""}
    </span></div>
    <pre><code class="hljs language-${esc(lang)}" ${canRun ? 'spellcheck="false"' : ""}>${highlight(code, lang)}</code></pre>
    ${canRun ? `<div class="cb-io" hidden><label class="cb-in"><span>Input for <code>input()</code> <small>(one line per call)</small></span><textarea rows="2" spellcheck="false"></textarea></label><div class="cb-status" aria-live="polite"></div><pre class="cb-out" aria-live="polite"></pre></div>` : ""}
  </div>`;
}

let configured = false;
function configure() {
  if (configured) return; configured = true;
  marked.use({ gfm: true, breaks: false, renderer: {
    code(code, info) { const lang = (info || "").trim().split(/\s+/)[0].toLowerCase(); return codeBlockHTML(code, lang) + "\n"; },
    heading(text, level, raw) { return `<h${level} data-raw="${esc(raw)}">${text}</h${level}>\n`; },
    link(href, title, text) { const ext = /^https?:/.test(href); return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ""}${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`; },
  } });
}

export function stripFrontmatter(t) { return t.replace(/^\s*---\n[\s\S]*?\n---\n?/, ""); }

export function renderMarkdown(text, { sections = true } = {}) {
  configure();
  const root = document.createElement("div"); root.className = "prose";
  root.innerHTML = marked.parse(stripFrontmatter(text));
  // callouts
  $$("blockquote", root).forEach(bq => {
    const first = bq.textContent.trim().slice(0, 2); const k = Object.keys(CALLOUT).find(e => first.startsWith(e));
    if (k) { bq.classList.add("callout", CALLOUT[k]); const p = bq.querySelector("p"); if (p) { p.innerHTML = p.innerHTML.replace(k, `<span class="callout-ic">${k}</span>`); } }
  });
  // external tables scroll
  $$("table", root).forEach(t => { const w = document.createElement("div"); w.className = "tablewrap"; t.replaceWith(w); w.appendChild(t); });
  if (sections) {
    const kids = [...root.childNodes]; root.innerHTML = ""; let cur = null;
    for (const n of kids) {
      if (n.nodeType === 1 && n.tagName === "H2") {
        const raw = n.dataset.raw || n.textContent; const m = raw.match(/^(\d+)\.\s*(.*)$/);
        cur = document.createElement("section"); cur.className = "sec"; cur.dataset.n = m ? m[1] : "";
        const title = m ? m[2] : raw;
        cur.innerHTML = `<h2 class="sec-h" tabindex="0" role="button" aria-expanded="true"><span class="sec-ic">${SECTION_ICON[m?.[1]] || "📄"}</span><span>${esc(title)}</span><span class="sec-caret" aria-hidden="true">▾</span></h2><div class="sec-body"></div>`;
        cur.id = "sec-" + (m ? m[1] : root.children.length);
        root.appendChild(cur);
      } else if (cur) { if (!(n.nodeType === 1 && n.tagName === "HR")) cur.querySelector(".sec-body").appendChild(n); }
      else root.appendChild(n);
    }
    $$(".sec-h", root).forEach(h => {
      const toggle = () => { const s = h.parentElement; const c = s.classList.toggle("closed"); h.setAttribute("aria-expanded", String(!c)); };
      h.addEventListener("click", toggle); h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });
  }
  wireCode(root);
  return root;
}

// ---------- interactive code blocks ----------
const copyText = async s => { try { await navigator.clipboard.writeText(s); } catch { const t = document.createElement("textarea"); t.value = s; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); } };

export function wireCode(root) {
  $$(".cb", root).forEach(cb => {
    if (cb.dataset.wired) return; cb.dataset.wired = 1;
    const code = $("code", cb), orig = code.textContent, lang = cb.dataset.lang;
    const io = $(".cb-io", cb), out = $(".cb-out", cb), status = $(".cb-status", cb), stdin = $("textarea", cb);
    const runBtn = $('[data-act="run"]', cb), editBtn = $('[data-act="edit"]', cb), resetBtn = $('[data-act="reset"]', cb);
    let editing = false;
    const src = () => code.textContent.replace(/ /g, " ");
    const setRun = running => { if (runBtn) { runBtn.textContent = running ? "⏹ Stop" : "▶ Run"; runBtn.classList.toggle("stop", running); } };
    const leaveEdit = () => { editing = false; code.removeAttribute("contenteditable"); cb.classList.remove("editing"); editBtn.textContent = "✏️ Edit"; const s = src(); code.innerHTML = highlight(s, lang); };
    cb.addEventListener("click", async e => {
      const b = e.target.closest("[data-act]"); if (!b) return; const act = b.dataset.act;
      if (act === "copy") { await copyText(src()); b.textContent = "✓ Copied"; setTimeout(() => b.textContent = "📋 Copy", 1400); }
      if (act === "edit") {
        if (editing) return leaveEdit();
        editing = true; const s = src(); code.textContent = s; code.setAttribute("contenteditable", "plaintext-only"); if (code.contentEditable !== "plaintext-only") code.contentEditable = "true";
        cb.classList.add("editing"); b.textContent = "✓ Done"; resetBtn.hidden = false; code.focus();
      }
      if (act === "reset") { editing = false; code.removeAttribute("contenteditable"); cb.classList.remove("editing"); editBtn.textContent = "✏️ Edit"; code.innerHTML = highlight(orig, lang); b.hidden = true; }
      if (act === "run") {
        if (runBtn.classList.contains("stop")) return stop();
        const s = src(); io.hidden = false;
        const needsIn = /\binput\s*\(/.test(s) && !stdin.value.trim();
        $(".cb-in", cb).style.display = /\binput\s*\(/.test(s) ? "" : "none";
        if (needsIn) { status.textContent = "👆 This program calls input(): type its input above, then press Run."; stdin.focus(); return; }
        out.innerHTML = ""; status.textContent = ""; setRun(true);
        await run(s, { stdin: stdin.value, onStatus: t => status.textContent = t,
          onOut: (t, err) => { const sp = document.createElement("span"); if (err) sp.className = "err"; sp.textContent = t; out.appendChild(sp); status.textContent = ""; } });
        setRun(false);
        if (!out.textContent.trim()) status.textContent = "✓ Finished - the code printed nothing.";
        else if (out.querySelector(".err") && /can't start new thread|Resource temporarily|No module named|socket|BlockingIOError/.test(out.textContent)) status.textContent = "💡 Browsers can't do real threads, processes or network sockets - run this one on your own machine.";
      }
    });
    code.addEventListener("keydown", e => {
      if (!editing) return;
      if (e.key === "Tab") { e.preventDefault(); document.execCommand("insertText", false, "    "); }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runBtn?.click(); }
    });
  });
}
