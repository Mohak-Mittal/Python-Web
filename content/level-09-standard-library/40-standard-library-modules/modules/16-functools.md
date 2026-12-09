---
title: "functools"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`functools` has tools for working with functions: `lru_cache`, `partial`, `reduce`, `wraps`, `cached_property` and `singledispatch`.**

```python
from functools import lru_cache, partial, reduce, cached_property
@lru_cache(maxsize=None)
def fib(n): return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(50), fib.cache_info().hits > 0)
print(partial(int, base=2)("101"), reduce(lambda a, b: a * b, range(1, 6)))
```

```text
12586269025 True
5 120
```

---

## 2. Why does it exist?
`lru_cache` remembers results, `partial` pre-fills arguments, `wraps` keeps decorator metadata, `total_ordering` fills in comparison methods.

---

## 4. How does it work?
`cache` (3.9+) is an unbounded `lru_cache`. Arguments to cached functions must be hashable. `singledispatch` picks an implementation by the argument's type.
> 💡 **Tip:** `@cache` turns slow recursion into fast dynamic programming.

---

## 8. Common mistakes
### Mistake 1: Caching functions with mutable arguments
Lists aren't hashable.

---

## 10. Related concepts
- itertools
- operator
- Decorators

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
