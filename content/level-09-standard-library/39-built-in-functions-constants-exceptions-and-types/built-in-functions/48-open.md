---
title: "open()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`open(path, mode)` opens a file and returns a file object; use it with `with` so it closes automatically.**

```python
import os, tempfile
path = os.path.join(tempfile.mkdtemp(), "demo.txt")
with open(path, "w", encoding="utf-8") as f:
    f.write("line 1\nline 2\n")
with open(path, encoding="utf-8") as f:
    print(f.read().splitlines())
with open(path, "a") as f:
    f.write("line 3\n")
print(sum(1 for _ in open(path)))
```

```text
['line 1', 'line 2']
3
```

---

## 2. Why does it exist?
Modes: `r` read, `w` write (truncates), `a` append, `x` create-only, add `b` for bytes. Always pass `encoding="utf-8"` for text.

---

## 6. Parameters and return values
### Parameters and returns
- `file`, `mode="r"`, `encoding=None`, `newline`, `errors`.
- Returns a file object (text or binary).
> ⚠️ **Watch out:** `"w"` erases the file immediately.

---

## 8. Common mistakes
### Mistake 1: Forgetting to close
Use `with open(...) as f:`.

---

## 10. Related concepts
- print()
- input()
- Context Managers

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
