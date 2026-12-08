---
title: "Self"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Self` (3.11+) means "the same class as the object this method belongs to", including subclasses.**

```python
from typing import Self

class Builder:
    def __init__(self): self.parts = []
    def add(self, p: str) -> Self:
        self.parts.append(p)
        return self

class FancyBuilder(Builder): ...

print(type(FancyBuilder().add("a").add("b")).__name__)
```

```text
FancyBuilder
```

---

## 2. Why does it exist?
Method chaining and alternative constructors should return the caller's own class. With `Self`, a subclass call is typed as the subclass, not the parent.

---

## 4. How does it work?
Use it for `return self` methods and `@classmethod` factories. It also removes the need to quote the class name in its own body.
> 💡 **Tip:** before 3.11 you would write a `TypeVar` bound to the class.

---

## 8. Common mistakes
### Mistake 1: Annotating with the base class name
`-> Builder` makes a checker forget the subclass type.

---

## 10. Related concepts
- Forward References
- TypeVar
- Bounded TypeVars

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
