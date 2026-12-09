---
title: "glob"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`glob` finds files whose names match a shell-style pattern.**

```python
import glob, os, tempfile
d = tempfile.mkdtemp()
for n in ("a.py", "b.py", "c.txt"): open(os.path.join(d, n), "w").close()
print(sorted(os.path.basename(p) for p in glob.glob(os.path.join(d, "*.py"))))
print(sorted(os.path.basename(p) for p in glob.glob(os.path.join(d, "?.*"))))
```

```text
['a.py', 'b.py']
['a.py', 'b.py', 'c.txt']
```

---

## 2. Why does it exist?
`*` matches any characters, `?` one character, `[ab]` a set, and `**` with `recursive=True` descends into sub-folders.

---

## 4. How does it work?
Results come back in arbitrary order, so wrap in `sorted`. `Path.glob` does the same thing in `pathlib`.
> 💡 **Tip:** `glob.glob("**/*.py", recursive=True)` finds all Python files below here.

---

## 8. Common mistakes
### Mistake 1: Relying on the result order
Always sort.

---

## 10. Related concepts
- fnmatch
- pathlib
- os

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
