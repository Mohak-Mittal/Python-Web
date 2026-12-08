---
title: "Iterable"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Iterable[T]` hints anything you can loop over with `for`, i.e. anything with `__iter__`.**

```python
from collections.abc import Iterable

def total(xs: Iterable[int]) -> int:
    return sum(xs)

print(total([1, 2]), total({3, 4}), total(x for x in range(3)))
```

```text
3 7 3
```

---

## 2. Why does it exist?
It is the most permissive hint for "I just loop once". Callers can pass lists, sets, generators, files.

---

## 4. How does it work?
Iterables may be consumed only once (a generator), so don't loop twice over an `Iterable` parameter without first making a list.
```python
from collections.abc import Iterable
def twice(xs: Iterable[int]):
    xs = list(xs)
    return sum(xs), len(xs)
print(twice(i for i in range(4)))
```

```text
(6, 4)
```

---

## 8. Common mistakes
### Mistake 1: Iterating an `Iterable` twice
A generator is empty the second time.

---

## 10. Related concepts
- Iterator
- Sequence
- Generator

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
