---
title: "platform"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`platform` reports information about the machine and Python build: system, release, architecture and version.**

```python
import platform
print(isinstance(platform.system(), str), platform.python_version().count(".") == 2)
print(platform.python_implementation(), len(platform.machine()) > 0)
```

```text
True True
CPython True
```

---

## 2. Why does it exist?
Use it for bug reports and for choosing platform-specific behavior: `platform.system()` returns `"Linux"`, `"Darwin"` or `"Windows"`.

---

## 4. How does it work?
`platform.platform()` gives a descriptive string, `platform.uname()` a named tuple. Use `sys.platform` for a short key.
> 🧠 **Remember:** `sys.platform` is the quick check; `platform` has the detail.

---

## 8. Common mistakes
### Mistake 1: Parsing the long platform string
Use the specific functions.

---

## 10. Related concepts
- sys
- os
- subprocess

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
