---
title: "NewType"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`NewType` creates a distinct type for the checker that is the same underlying type at runtime.**

```python
from typing import NewType

UserId = NewType("UserId", int)
OrderId = NewType("OrderId", int)

def load(u: UserId) -> str:
    return f"user {u}"

uid = UserId(42)
print(load(uid), type(uid).__name__)
# load(OrderId(42))   # checker error: wrong id type
```

```text
user 42 int
```

---

## 2. Why does it exist?
It prevents mixing up values that share a type, like user ids and order ids, with zero runtime cost: `UserId(42)` simply returns `42`.

---

## 4. How does it work?
At runtime `NewType` makes a tiny callable, not a class, so you cannot subclass it or use it in `isinstance`.
> 🎯 **Real world:** id types, units (meters vs feet) and validated strings.

---

## 8. Common mistakes
### Mistake 1: Using NewType for isinstance checks
Use a real class if you need a runtime type.

---

## 10. Related concepts
- Type Aliases
- type Statement
- Bounded TypeVars

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
