---
title: "fnmatch"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`fnmatch` tests a name against a shell-style pattern without touching the file system.**

```python
import fnmatch
names = ["a.py", "b.txt", "test_x.py"]
print(fnmatch.filter(names, "*.py"), fnmatch.fnmatch("Test.PY", "*.py"))
print(fnmatch.fnmatchcase("Test.PY", "*.py"), fnmatch.translate("*.py")[:12])
```

```text
['a.py', 'test_x.py'] False
False (?s:.*\.py)\
```

---

## 2. Why does it exist?
Good for filtering lists of names (ignore rules, file types). `glob` uses it internally.

---

## 4. How does it work?
`fnmatch` follows the OS's case rules; `fnmatchcase` is always case-sensitive.
> 🧠 **Remember:** `glob` searches the disk; `fnmatch` only compares strings.

---

## 8. Common mistakes
### Mistake 1: Using regex syntax
Patterns use `*` and `?`, not `.*`.

---

## 10. Related concepts
- glob
- re
- pathlib

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
