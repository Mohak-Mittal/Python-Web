---
title: "TypeVar"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`TypeVar` creates a placeholder type that lets a function or class say "whatever type goes in comes out".**

```python
from typing import TypeVar

T = TypeVar("T")

def first(xs: list[T]) -> T:
    return xs[0]

print(first([1, 2]), first(["a"]))
print(T.__name__)
```

```text
1 a
T
```

---

## 2. Why does it exist?
Without it you would use `Any` and lose the link between input and output types: `first([1])` is `int`, `first(["a"])` is `str`.

---

## 4. How does it work?
The name string must match the variable. Each distinct call solves `T` separately. In 3.12+ you can skip the object: `def first[T](xs: list[T]) -> T:`.
```python
def first[T](xs: list[T]) -> T:
    return xs[0]
print(first((9, 8)) if False else first([9, 8]))
```

```text
9
```

---

## 8. Common mistakes
### Mistake 1: Using a `TypeVar` once in a signature
A `TypeVar` used only once links nothing; use the concrete type or `Any`.

---

## 10. Related concepts
- Bounded TypeVars
- Constrained TypeVars
- Generic Functions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
