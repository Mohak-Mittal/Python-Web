---
title: "stat"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`stat` interprets the results of `os.stat()`: file types and permission bits.**

```python
import stat, os, tempfile
p = tempfile.mkstemp()[1]
os.chmod(p, 0o640)
mode = os.stat(p).st_mode
print(stat.S_ISREG(mode), oct(stat.S_IMODE(mode)), stat.filemode(mode))
print(bool(mode & stat.S_IRUSR), bool(mode & stat.S_IXUSR))
```

```text
True 0o640 -rw-r-----
True False
```

---

## 2. Why does it exist?
Use it to check whether a path is a file, directory or link and which permissions are set.

---

## 4. How does it work?
`stat.filemode(mode)` gives the familiar `-rw-r-----` string. Permission numbers are written in octal, like `0o755`.
> 💡 **Tip:** `Path.stat().st_size` gives a file's size.

---

## 8. Common mistakes
### Mistake 1: Reading permissions as decimal
`420` means `0o644`.

---

## 10. Related concepts
- os
- pathlib
- shutil

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
