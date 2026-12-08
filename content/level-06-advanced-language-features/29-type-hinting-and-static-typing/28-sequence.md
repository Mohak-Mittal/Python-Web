---
title: "Sequence"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Sequence[T]` is the hint for any ordered, indexable, sized collection: lists, tuples, strings, ranges.**

```python
from collections.abc import Sequence

def last(xs: Sequence[int]) -> int:
    return xs[-1]

print(last([1, 2]), last((3, 4)), last(range(5)))
print(isinstance([1], Sequence), isinstance({1}, Sequence))
```

```text
2 4 4
True False
```

---

## 2. Why does it exist?
Accepting `Sequence` instead of `list` lets callers pass a tuple or range, and tells readers you will not mutate it.

---

## 4. How does it work?
It supports `len`, indexing, slicing, iteration and `in`. It has no `append`. `Sequence[T]` is covariant in `T`, so `Sequence[bool]` is accepted as `Sequence[int]`.
> 💡 **Tip:** parameters: abstract types (`Sequence`); return values: concrete types (`list`).

---

## 8. Common mistakes
### Mistake 1: Forgetting `str` is a `Sequence[str]`
A function taking `Sequence[str]` also accepts a plain string.

---

## 10. Related concepts
- Iterable
- Mapping
- Covariance

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
