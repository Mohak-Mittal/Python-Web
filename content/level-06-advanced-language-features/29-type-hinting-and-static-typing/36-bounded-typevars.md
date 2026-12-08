---
title: "Bounded TypeVars"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A bounded TypeVar, `TypeVar("T", bound=X)`, accepts only `X` or its subclasses and keeps the exact subtype.**

```python
from typing import TypeVar

class Animal:
    def name(self) -> str: return "animal"
class Cat(Animal):
    def name(self) -> str: return "cat"

A = TypeVar("A", bound=Animal)

def loudest(a: A, b: A) -> A:
    return a if a.name() >= b.name() else b

print(loudest(Cat(), Cat()).name())
```

```text
cat
```

---

## 2. Why does it exist?
You can call methods of the bound inside the function, yet the caller gets back the specific subtype (`Cat`, not just `Animal`).

---

## 4. How does it work?
Bounds can be protocols too: `bound=Comparable`. In 3.12: `def f[A: Animal](a: A) -> A:`. Passing a type outside the bound is flagged.
```python
class Animal: ...
class Cat(Animal): ...
def pick[A: Animal](a: A) -> A: return a
print(type(pick(Cat())).__name__)
```

```text
Cat
```

---

## 8. Common mistakes
### Mistake 1: Annotating with `Animal` and expecting `Cat` back
`def f(a: Animal) -> Animal` loses the subtype.

---

## 10. Related concepts
- TypeVar
- Constrained TypeVars
- Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
