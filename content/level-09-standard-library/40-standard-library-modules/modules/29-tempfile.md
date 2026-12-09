---
title: "tempfile"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`tempfile` creates temporary files and folders that clean up after themselves.**

```python
import tempfile, os
with tempfile.TemporaryDirectory() as d:
    p = os.path.join(d, "x.txt")
    open(p, "w").write("data")
    print(os.path.exists(p))
print(os.path.exists(d))
with tempfile.NamedTemporaryFile("w+", suffix=".txt") as f:
    f.write("hello"); f.seek(0)
    print(f.read(), f.name.endswith(".txt"))
```

```text
True
False
hello True
```

---

## 2. Why does it exist?
Safe, unique names with correct permissions, and automatic deletion when the `with` block ends.

---

## 4. How does it work?
Avoid the old `mktemp` (a race condition). `mkdtemp()` and `mkstemp()` create items you must delete yourself.
> 💡 **Tip:** use temp dirs in tests so they never touch real files.

---

## 8. Common mistakes
### Mistake 1: Making temp files with fixed names
They can collide or be hijacked.

---

## 10. Related concepts
- shutil
- os
- pathlib

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
