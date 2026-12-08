---
title: "@lru_cache"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`functools.lru_cache` remembers the results of a function for given arguments, evicting the least recently used when full.**

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
print(fib.cache_info())
```

```text
12586269025
CacheInfo(hits=48, misses=51, maxsize=None, currsize=51)
```

---

## 2. Why does it exist?
It turns exponential recursion into linear work and avoids recomputing expensive pure functions.

---

## 4. How does it work?
Arguments must be hashable. `cache_clear()` empties it; `maxsize=128` is the default. Only cache **pure** functions.
> 💡 **Tip:** `cache_info()` shows hits and misses so you can tune `maxsize`.

---

## 8. Common mistakes
### Mistake 1: Caching a function with side effects
Later calls skip the side effects.

### Mistake 2: Passing a list argument
Lists are unhashable: `TypeError`.

---

## 10. Related concepts
- `@cache`
- Memoization
- `@cached_property`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
