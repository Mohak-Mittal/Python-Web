---
title: "Variance"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Variance describes whether `Box[Sub]` can stand in for `Box[Base]` (covariant), the reverse (contravariant), or neither (invariant).**

```python
from collections.abc import Sequence

dogs: list[bool] = [True]
nums: Sequence[int] = dogs   # fine: Sequence is covariant
print(nums)
```

```text
[True]
```

---

## 2. Why does it exist?
It decides whether substituting a more specific type is safe. For example a list of `bool` cannot be used as a list of `int`, because someone could append a plain `int`.

---

## 4. How does it work?
- Covariant: only produces values (read-only: `Sequence`, `tuple`, `frozenset`).
- Contravariant: only consumes values (`Callable` parameters).
- Invariant: reads and writes (`list`, `dict`).

TypeVars declare it with `covariant=True`, `contravariant=True`, or (3.12) inference.
> 🧠 **Remember:** produce -> covariant, consume -> contravariant, both -> invariant.

---

## 8. Common mistakes
### Mistake 1: Passing `list[bool]` where `list[int]` is wanted
The checker rejects it for good reason; take `Sequence[int]`.

---

## 10. Related concepts
- Covariance
- Contravariance
- Invariance

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
