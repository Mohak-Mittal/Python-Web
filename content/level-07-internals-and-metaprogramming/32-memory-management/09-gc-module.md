---
title: "gc Module"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**The `gc` module lets you run, tune, and inspect the cycle collector.**

```python
import gc
print(gc.isenabled())
gc.disable(); print(gc.isenabled()); gc.enable()
print(isinstance(gc.collect(), int))
print(isinstance(gc.get_objects(), list))
```

```text
True
False
True
True
```

---

## 2. Why does it exist?
Use it for debugging leaks, forcing a collection in tests, or pausing the collector during a short, allocation-heavy section.

---

## 4. How does it work?
Handy calls: `gc.collect()`, `gc.get_objects()`, `gc.get_referrers(obj)`, `gc.get_threshold()`, `gc.set_threshold(...)`, `gc.freeze()` (useful before forking).
> ⚠️ **Watch out:** disabling GC can leak cycles; re-enable it.

---

## 8. Common mistakes
### Mistake 1: Disabling GC and forgetting to re-enable
Memory grows if cycles are created.

---

## 10. Related concepts
- Garbage Collection
- Generational Garbage Collection
- Memory Leaks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
