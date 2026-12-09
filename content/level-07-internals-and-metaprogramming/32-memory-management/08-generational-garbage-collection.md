---
title: "Generational Garbage Collection"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Generational GC sorts objects by age and checks young ones often and old ones rarely.**

```python
import gc
print(len(gc.get_threshold()), len(gc.get_count()))
```

```text
3 3
```

---

## 2. Why does it exist?
Most objects die young, so checking only the newest generation is cheap and finds most garbage. Survivors move to older generations, scanned less often.

---

## 4. How does it work?
CPython has generations 0, 1 and 2 with thresholds from `gc.get_threshold()`. (Python 3.12 and 3.13 differ in details; 3.14 introduced an incremental collector.) Treat the numbers as tuning knobs.
> 🐍 **Fun fact:** the "generational hypothesis": most objects die young.

---

## 8. Common mistakes
### Mistake 1: Tuning thresholds without measuring
Profile first.

---

## 10. Related concepts
- Garbage Collection
- gc Module
- Memory Profiling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
