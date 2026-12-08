---
title: "Constrained TypeVars"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A constrained TypeVar, `TypeVar("T", int, str)`, must be exactly one of the listed types in each call.**

```python
from typing import TypeVar

S = TypeVar("S", str, bytes)

def double(x: S) -> S:
    return x + x

print(double("ab"), double(b"cd"))
print(S.__constraints__)
```

```text
abab b'cdcd'
(<class 'str'>, <class 'bytes'>)
```

---

## 2. Why does it exist?
Use it when a function works for a few unrelated types and the result must match the input, such as `str` in, `str` out.

---

## 4. How does it work?
A checker checks the body once per constraint. Unlike a bound, a subclass of a constraint is treated as the constraint itself. Mixing, e.g. `double` with str and bytes together, is flagged.
> 💡 **Tip:** if the types share a base class or protocol, use a bound instead.

---

## 8. Common mistakes
### Mistake 1: Using one constraint
A constraint list needs at least two types; use `bound` for one.

---

## 10. Related concepts
- Bounded TypeVars
- TypeVar
- Union

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
