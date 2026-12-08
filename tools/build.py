#!/usr/bin/env python3
"""
Python Quest - data builder.

Scans  content/  (the single source of truth: markdown notes + level.json / topic.json / quiz.json)
and generates the small JSON files the website reads:

    data/curriculum.json    levels > topics > ordered notes (+ reading times, quiz/extras pointers)
    data/search-index.json  title + one-line definition + tags for the Ctrl+K search
    data/cards.json         flashcards (note title -> bold definition) + glossary

Run it after you add/rename/edit notes:      python tools/build.py
Only needs Python 3.8+ (standard library only).
"""
import json, re, sys, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT, DATA = ROOT / "content", ROOT / "data"
warnings = []

def split_fm(text):
    text = text.lstrip()
    m = re.match(r"---\n(.*?)\n---\n?(.*)", text, re.S)
    if not m:
        return {}, text
    fm = {}
    for line in m.group(1).splitlines():
        k, _, v = line.partition(":")
        v = v.strip()
        if v.startswith("[") and v.endswith("]"):
            fm[k.strip()] = [x.strip() for x in v[1:-1].split(",") if x.strip()]
        else:
            fm[k.strip()] = v[1:-1] if len(v) > 1 and v[0] == '"' and v[-1] == '"' else v
    return fm, m.group(2)

def plain(s):
    s = re.sub(r"`([^`]*)`", r"\1", s)
    s = re.sub(r"\*\*(.*?)\*\*", r"\1", s)
    s = re.sub(r"\[(.*?)\]\(.*?\)", r"\1", s)
    return re.sub(r"\s+", " ", s).strip()

def minutes(body):
    code = re.findall(r"```.*?```", body, re.S)
    prose = re.sub(r"```.*?```", " ", body, flags=re.S)
    words = len(re.findall(r"\w+", prose))
    code_lines = sum(c.count("\n") for c in code)
    return max(1, round(words / 200 + code_lines / 25))

def definition(body):
    m = re.search(r"^## 1\. .*?\n+\*\*(.+?)\*\*", body, re.S | re.M)
    return m.group(1).strip() if m else ""

def note_record(path):
    fm, body = split_fm(path.read_text(encoding="utf-8"))
    rid = path.relative_to(CONTENT).with_suffix("").as_posix()
    return rid, fm, body

levels, notes, search, cards = [], {}, [], []
for ldir in sorted(p for p in CONTENT.iterdir() if p.is_dir() and p.name.startswith("level-")):
    lm = json.loads((ldir / "level.json").read_text(encoding="utf-8"))
    lm["id"] = ldir.name
    lm["topics"] = []
    extras = {}
    for kind in ("cheatsheet", "project"):
        p = ldir / "extras" / f"{kind}.md"
        if p.exists():
            rid, fm, body = note_record(p)
            extras[kind] = {"id": rid, "title": fm.get("title", kind.title()), "m": minutes(body)}
    lm["extras"] = extras
    for tdir in sorted(p for p in ldir.iterdir() if p.is_dir() and p.name[:2].isdigit()):
        tm = json.loads((tdir / "topic.json").read_text(encoding="utf-8"))
        t = {"n": tm["n"], "name": tm["name"], "intro": tm["intro"], "dir": f"{ldir.name}/{tdir.name}", "groups": [], "count": 0, "m": 0}
        if (tdir / "quiz.json").exists():
            qn = len(json.loads((tdir / "quiz.json").read_text(encoding="utf-8")).get("questions", []))
            t["quiz"] = {"path": f"content/{ldir.name}/{tdir.name}/quiz.json", "n": qn}
        for g in tm["groups"]:
            ids = []
            for rel in g["notes"]:
                p = tdir / rel
                if not p.exists():
                    warnings.append(f"missing file listed in topic.json: {p}"); continue
                rid, fm, body = note_record(p)
                title = fm.get("title", p.stem)
                soon = "Coming soon" in body or "still being written" in body
                if soon:
                    notes[rid] = {"t": title, "ty": fm.get("type", "python-concept").replace("python-", ""), "l": lm["n"], "p": tm["n"], "m": 0, "soon": 1}
                    ids.append(rid); t["soon"] = t.get("soon", 0) + 1
                    continue
                m = minutes(body)
                d = definition(body)
                notes[rid] = {"t": title, "ty": fm.get("type", "python-concept").replace("python-", ""), "l": lm["n"], "p": tm["n"], "m": m}
                ids.append(rid)
                t["m"] += m
                tags = fm.get("tags", []) if isinstance(fm.get("tags"), list) else []
                heads = [plain(h) for h in re.findall(r"^### (.+)$", body, re.M)][:8]
                search.append({"id": rid, "t": title, "l": lm["n"], "p": tm["n"], "d": plain(d)[:170], "k": " ".join(tags + heads)[:200]})
                if d:
                    cards.append({"id": rid, "t": title, "d": d, "l": lm["n"], "p": tm["n"]})
            t["groups"].append({"name": g["name"], "notes": ids})
            t["count"] += sum(1 for i in ids if not notes[i].get("soon"))
        lm["topics"].append(t)
    lm["count"] = sum(t["count"] for t in lm["topics"])
    lm["soon"] = sum(t.get("soon", 0) for t in lm["topics"])
    lm["m"] = sum(t["m"] for t in lm["topics"])
    levels.append(lm)

# extras + guide are readable too
for p in list(CONTENT.glob("level-*/extras/*.md")) + list(CONTENT.glob("guide/*.md")):
    rid, fm, body = note_record(p)
    notes[rid] = {"t": fm.get("title", p.stem), "ty": "extra", "l": int(fm.get("level", 0) or 0), "p": 0, "m": minutes(body)}

# integrity: internal links must resolve
for p in CONTENT.rglob("*.md"):
    body = p.read_text(encoding="utf-8")
    for m in re.finditer(r"\]\(#/read/([^)]+)\)", body):
        if m.group(1) not in notes:
            warnings.append(f"broken link in {p.relative_to(CONTENT)} -> {m.group(1)}")

DATA.mkdir(exist_ok=True)
out = {"version": "1.0.0", "built": datetime.date.today().isoformat(),
       "totals": {"levels": len(levels), "topics": sum(len(l["topics"]) for l in levels), "notes": sum(l["count"] for l in levels), "soon": sum(l["soon"] for l in levels),
                  "minutes": sum(l["m"] for l in levels), "quizQuestions": sum(t.get("quiz", {}).get("n", 0) for l in levels for t in l["topics"])},
       "levels": levels, "notes": notes}
dump = lambda name, obj: (DATA / name).write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
dump("curriculum.json", out); dump("search-index.json", search); dump("cards.json", cards)
tt = out["totals"]
print(f"built ({tt['soon']} notes still marked coming-soon): {tt['levels']} levels, {tt['topics']} topics, {tt['notes']} notes, {len(cards)} flashcards, "
      f"{tt['quizQuestions']} quiz questions, ~{tt['minutes']//60}h of reading")
for w in warnings[:40]: print("WARN", w)
if len(warnings) > 40: print(f"... and {len(warnings)-40} more warnings")
sys.exit(0)
