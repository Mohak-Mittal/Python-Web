---
title: "Memory Profiling"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Memory profiling measures how much memory your program uses and which code is responsible.**

```python
import sys
nums = list(range(1000))
print(sys.getsizeof(nums) < sys.getsizeof(nums) + 1)
print(sys.getsizeof(1.5) > 0)
```

```text
True
True
```

---

## 2. Why does it exist?
Guessing is unreliable. Measure with `tracemalloc` (standard library), `sys.getsizeof` (shallow size), or third-party tools like `memory_profiler`, `memray` and `pympler`.

---

## 4. How does it work?
`sys.getsizeof` doesn't include referenced objects, so a list's reported size excludes its items. Use `tracemalloc` snapshots to compare before and after.
> ⚠️ **Watch out:** `getsizeof` is shallow.

---

## 8. Common mistakes
### Mistake 1: Summing `getsizeof` and calling it the total
Nested objects are missing.

---

## 10. Related concepts
- tracemalloc
- Memory Leaks
- __slots__

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
