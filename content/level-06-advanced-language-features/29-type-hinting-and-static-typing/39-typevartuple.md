---
title: "TypeVarTuple"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`TypeVarTuple` (3.11+) is a placeholder for any number of types, used for variadic generics like array shapes.**

```python
from typing import TypeVarTuple, Generic

Ts = TypeVarTuple("Ts")

class Row(Generic[*Ts]):
    def __init__(self, *items: *Ts):
        self.items = items

r = Row(1, "a", 2.5)
print(r.items)
```

```text
(1, 'a', 2.5)
```

---

## 2. Why does it exist?
Generic classes normally have a fixed number of type parameters; `TypeVarTuple` covers "zero or more", such as `tuple[int, str, float]` or tensor dimensions.

---

## 4. How does it work?
Unpack with `*Ts`. In 3.12 syntax: `class Row[*Ts]:`. Functions can capture `*args: *Ts` and return `tuple[*Ts]`.
```python
def pack[*Ts](*args: *Ts) -> tuple[*Ts]:
    return args
print(pack(1, "a"))
```

```text
(1, 'a')
```

---

## 8. Common mistakes
### Mistake 1: Using `*Ts` on old Python
It needs 3.11+ (the `*Ts` syntax); earlier use `Unpack[Ts]`.

---

## 10. Related concepts
- TypeVar
- tuple
- Generic Classes

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
