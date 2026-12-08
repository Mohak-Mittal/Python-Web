---
title: "Generator Memory Efficiency"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**Generators keep only the current value in memory, so their footprint stays tiny however many items they produce.**

```python
import sys
as_list = [i for i in range(100000)]
as_gen = (i for i in range(100000))
print(sys.getsizeof(as_list) > 100 * sys.getsizeof(as_gen))
```

```text
True
```

---

## 2. Why does it exist?
Processing millions of rows or an endless stream is possible only if you don't hold them all at once.

---

## 4. How does it work?
Trade-offs: no indexing, no `len()`, one pass only, and each access recomputes. Use a list when you need random access or several passes.

```python
def total(n):
    s = 0
    for i in range(n):
        s += i
    return s
print(total(1000000) == sum(i for i in range(1000000)))
```

```text
True
```

---

## 8. Common mistakes
### Mistake 1: Assuming generators are always faster
They save memory; for small data a list can be faster.

---

## 10. Related concepts
- Lazy Iteration
- Generator Pipelines
- Generator Expressions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
