---
title: "Safe File Handling"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Handle files defensively: validate names and types, limit sizes, and use temporary files and context managers.**

```python
import tempfile, os
from pathlib import Path

MAX = 1_000_000
def save_upload(data: bytes, original_name: str, folder: Path):
    if len(data) > MAX:
        raise ValueError("file too large")
    suffix = Path(original_name).suffix.lower()
    if suffix not in {".png", ".jpg", ".txt"}:
        raise ValueError("type not allowed")
    with tempfile.NamedTemporaryFile(dir=folder, suffix=suffix, delete=False) as f:
        f.write(data)
    return Path(f.name)

d = Path(tempfile.mkdtemp())
p = save_upload(b"hello", "../../evil.txt", d)
print(p.parent == d, p.suffix)
```

```text
True .txt
```

---

## 2. Why does it exist?
Never use the user's file name as a path. Generate your own names, check size and type (not only the extension), and store uploads outside the web root.

---

## 4. How does it work?
Use `with` so files always close; use `tempfile` instead of guessable names in `/tmp`; avoid `os.path.exists` then `open` (a race: use `try/except` instead).
> ⚠️ **Watch out:** "check then use" races (TOCTOU) let attackers swap files in between.

---

## 8. Common mistakes
### Mistake 1: Trusting the file extension
Check the content (magic bytes) when it matters.

---

## 10. Related concepts
- Path Traversal
- File Permissions
- tempfile

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
