---
title: "Memory Pools"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**A memory pool is a chunk CPython splits into small fixed-size blocks to allocate small objects quickly.**

```python
import sys
print(sys.getsizeof(1), sys.getsizeof("") > 0)
print(hasattr(sys, "_debugmallocstats"))
```

```text
28 True
True
```

---

## 2. Why does it exist?
Asking the OS for memory is slow. `pymalloc` reserves arenas, cuts them into pools of same-sized blocks, and reuses freed blocks.

---

## 4. How does it work?
Objects up to 512 bytes use pymalloc; larger ones go to the system `malloc`. Freed memory often stays in the pool for reuse instead of returning to the OS.
> 🐍 **Fun fact:** that's why a Python process can stay large after you free lots of small objects.

---

## 8. Common mistakes
### Mistake 1: Expecting RSS to shrink when you `del` objects
Pools may be retained.

---

## 10. Related concepts
- Memory Fragmentation
- Object Allocation
- Memory Profiling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
