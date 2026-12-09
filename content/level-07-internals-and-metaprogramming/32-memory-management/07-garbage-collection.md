---
title: "Garbage Collection"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Garbage collection finds and frees objects that are unreachable, including reference cycles that counting can't handle.**

```python
import gc
print(gc.isenabled())
print(gc.collect() >= 0)
```

```text
True
True
```

---

## 2. Why does it exist?
In CPython, reference counting does most of the work; the garbage collector is a helper for cycles. It runs automatically based on allocation counts.

---

## 4. How does it work?
Only container objects (lists, dicts, instances) that can form cycles are tracked. You can call `gc.collect()` manually or disable the collector in special cases.
> 🧠 **Remember:** refcount is the main mechanism; GC is the cycle cleaner.

---

## 8. Common mistakes
### Mistake 1: Calling `gc.collect()` everywhere for speed
It usually doesn't help and costs time.

---

## 10. Related concepts
- Generational Garbage Collection
- gc Module
- Reference Cycles

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
