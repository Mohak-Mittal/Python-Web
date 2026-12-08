---
title: "Generic Functions"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A generic function uses a TypeVar so its return type depends on its argument types.**

```python
def pair[T](a: T, b: T) -> list[T]:
    return [a, b]

print(pair(1, 2), pair("a", "b"))
```

```text
[1, 2] ['a', 'b']
```

---

## 2. Why does it exist?
It keeps precise types where `Any` would lose them: `pair(1, 2)` is `list[int]`.

---

## 4. How does it work?
The older spelling: `T = TypeVar("T")` and `def pair(a: T, b: T) -> list[T]`. If arguments differ, the checker picks a common supertype: `pair(1, "a")` is `list[int | str]` (or `list[object]`).
```python
from typing import TypeVar
K = TypeVar("K")
def head(xs: list[K]) -> K: return xs[0]
print(head([1.5]))
```

```text
1.5
```

---

## 8. Common mistakes
### Mistake 1: A TypeVar that appears only in the return type
Nothing can solve it; the type is unknowable to callers.

---

## 10. Related concepts
- TypeVar
- Generic Classes
- Bounded TypeVars

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
