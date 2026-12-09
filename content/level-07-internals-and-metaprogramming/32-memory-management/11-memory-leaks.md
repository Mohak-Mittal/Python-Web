---
title: "Memory Leaks"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**A memory leak is memory that stays in use because something still references objects you no longer need.**

```python
cache = {}
def lookup(n):
    cache[n] = [0] * 10   # grows forever
    return cache[n]

for i in range(1000):
    lookup(i)
print(len(cache))
```

```text
1000
```

---

## 2. Why does it exist?
Python has no manual `free`, so leaks are usually "forgotten references": growing global caches, listeners never removed, or cycles with `__del__` problems.

---

## 4. How does it work?
Fix with bounded caches (`functools.lru_cache(maxsize=...)`), weak references, removing callbacks, and tracking growth with `tracemalloc`.
> 🎯 **Real world:** long-running web servers leak through unbounded module-level dicts.

---

## 8. Common mistakes
### Mistake 1: An unbounded cache
Add a size limit or expiry.

---

## 10. Related concepts
- tracemalloc
- Weak References
- Memory Profiling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
