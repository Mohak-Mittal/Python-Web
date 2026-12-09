---
title: "Memory Fragmentation"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Memory fragmentation is free memory split into small gaps that can't be reused for bigger requests.**

```python
big = [bytearray(1000) for _ in range(100000)]
keep = big[::2]       # keep every other block
del big               # holes remain in the arenas
```

---

## 2. Why does it exist?
It explains why process memory can stay high even though most objects are gone, especially with a mix of long-lived and short-lived allocations.

---

## 4. How does it work?
Mitigations: allocate similar-lifetime objects together, reuse buffers, use arrays or `numpy` for bulk data, or restart worker processes periodically.
> 💡 **Tip:** many servers recycle workers after N requests to reset memory.

---

## 8. Common mistakes
### Mistake 1: Blaming a "leak" for every large process
It may be fragmentation or retained pools.

---

## 10. Related concepts
- Memory Pools
- Memory Leaks
- Memory Profiling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
