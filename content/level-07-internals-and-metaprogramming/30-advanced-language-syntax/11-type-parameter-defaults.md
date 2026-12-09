---
title: "Type Parameter Defaults"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Type parameter defaults (PEP 696, Python 3.13+) give a type variable a fallback type, as in `class Box[T = int]`.**

```python
class Box[T = int]:
    def __init__(self, v: T | None = None):
        self.v = v

b = Box()   # checkers infer Box[int]
```

---

## 2. Why does it exist?
They let users write plain `Box` without supplying every parameter, like default arguments for types.

---

## 4. How does it work?
Syntax: `[T = default]`. Parameters with defaults must come after those without. Before 3.13 use `typing_extensions.TypeVar("T", default=int)`. Not runnable on 3.12.

---

## 8. Common mistakes
### Mistake 1: Running it on 3.12
It is a SyntaxError before 3.13.

---

## 10. Related concepts
- Type Parameter Syntax
- Generic Functions and Classes

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
