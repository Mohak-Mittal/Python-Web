---
title: "Free-Threaded Python"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Free-threaded Python is an experimental build (3.13+) with the GIL removed so threads can run Python code truly in parallel.**

```python
import sys
# 3.13+: reports whether the GIL is currently active
print(getattr(sys, "_is_gil_enabled", lambda: True)())
```

---

## 2. Why does it exist?
It aims to let multi-core machines speed up threaded Python code without switching to processes.

---

## 4. How does it work?
Defined by PEP 703; it ships as a separate build (often named `python3.13t`) and single-thread code can run a bit slower. Many C extensions need updating to support it. In 3.14 it became officially supported but still optional. The standard 3.12 interpreter used here always has a GIL.
> 🐍 **Fun fact:** `PYTHON_GIL=0` can turn the GIL off on a free-threaded build.

---

## 8. Common mistakes
### Mistake 1: Assuming all libraries work
Extensions not marked thread-safe may re-enable the GIL.

---

## 10. Related concepts
- GIL
- Global Interpreter Lock
- CPython versus PyPy

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
