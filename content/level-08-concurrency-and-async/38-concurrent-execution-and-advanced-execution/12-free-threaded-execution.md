---
title: "Free-Threaded Execution"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**Free-threaded Python is a build (3.13+, experimental) with the GIL removed so threads can run Python code in parallel.**

```python
import sys
print(hasattr(sys, "_is_gil_enabled"))
print(sys._is_gil_enabled() if hasattr(sys, "_is_gil_enabled") else "pre-3.13")
```

```text
True
True
```

---

## 2. Why does it exist?
It aims to give real multi-core speed-ups with plain threads. Install the `python3.13t` build to try it.

---

## 4. How does it work?
Single-thread speed can be a little slower, and some C extensions need updates. In 3.14 the build is officially supported but still optional. Check with `sys._is_gil_enabled()`.
> 🐍 **Fun fact:** the `t` in `python3.13t` stands for free-threaded.

---

## 8. Common mistakes
### Mistake 1: Assuming your code is thread-safe now
Races you never saw can appear; still use locks.

---

## 10. Related concepts
- GIL Impact
- Multiple Interpreters
- CPU-Bound Tasks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
