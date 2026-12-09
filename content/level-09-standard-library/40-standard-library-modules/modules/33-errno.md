---
title: "errno"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`errno` has named constants for operating-system error codes, matched to `OSError.errno`.**

```python
import errno, os
try:
    open("/no/such/file")
except OSError as e:
    print(e.errno == errno.ENOENT, errno.errorcode[e.errno], os.strerror(e.errno))
print(errno.EACCES, errno.EEXIST)
```

```text
True ENOENT No such file or directory
13 17
```

---

## 2. Why does it exist?
It lets you react to specific failures, such as "file missing" or "permission denied", without comparing numbers.

---

## 4. How does it work?
Python maps many codes to subclasses, so `except FileNotFoundError` is usually nicer than checking `errno`.
> 💡 **Tip:** catch `FileNotFoundError`, `PermissionError` and `FileExistsError` directly.

---

## 8. Common mistakes
### Mistake 1: Comparing against magic numbers
Use the named constants.

---

## 10. Related concepts
- OSError
- os
- Built-in Exceptions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
