---
title: "pathlib"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`pathlib.Path` represents file paths as objects with readable methods and the `/` operator.**

```python
from pathlib import Path
import tempfile
base = Path(tempfile.mkdtemp())
f = base / "notes" / "todo.txt"
f.parent.mkdir(parents=True)
f.write_text("buy milk\n", encoding="utf-8")
print(f.name, f.suffix, f.stem, f.exists(), f.read_text().strip())
print([p.name for p in base.rglob("*.txt")], f.parent.name)
```

```text
todo.txt .txt todo True buy milk
['todo.txt'] notes
```

---

## 2. Why does it exist?
Cleaner than string joins: `Path("a") / "b"`, `.read_text()`, `.glob()`, `.with_suffix()`. It handles Windows and Linux separators for you.

---

## 4. How does it work?
Useful: `Path.home()`, `Path.cwd()`, `.resolve()`, `.iterdir()`, `.unlink()`, `.stat().st_size`. `Path(__file__).parent` finds the folder of the script.
> 💡 **Tip:** `Path` objects work directly in `open()`.

---

## 8. Common mistakes
### Mistake 1: Mixing `str` paths and `Path` with `+`
Use `/`.

---

## 10. Related concepts
- os
- shutil
- glob

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
