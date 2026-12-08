---
title: "@cache"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`functools.cache` (Python 3.9+) is an unbounded memoizing decorator, a simpler `lru_cache(maxsize=None)`.**

```python
from functools import cache

@cache
def square(n):
    print("computing", n)
    return n * n

print(square(4), square(4))
```

```text
computing 4
16 16
```

---

## 2. Why does it exist?
For small pure functions you rarely need eviction, so the shorter spelling is nicer.

---

## 4. How does it work?
Memory grows with the number of distinct arguments, so avoid it for unbounded inputs. Use `lru_cache(maxsize=N)` there.

---

## 8. Common mistakes
### Mistake 1: Caching functions over huge input spaces
Memory can grow without limit.

---

## 10. Related concepts
- `@lru_cache`
- Memoization
- Pure functions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
