---
title: "TypeIs"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`TypeIs[T]` (3.13+) is a stricter guard that narrows to `T` when true and excludes `T` when false.**

```python
from typing import TypeIs   # 3.13+; typing_extensions on older versions

def is_int(x: int | str) -> TypeIs[int]:
    return isinstance(x, int)

def show(x: int | str) -> None:
    if is_int(x):
        print(x + 1)        # int here
    else:
        print(x.upper())    # str here
```

---

## 2. Why does it exist?
It behaves like `isinstance` for your own functions, so both branches narrow. This is more precise than `TypeGuard`.

---

## 4. How does it work?
The narrowed type must be compatible with the input type. Use it for custom predicate functions.
> 🧠 **Remember:** `TypeGuard` narrows only when true; `TypeIs` narrows both ways.

---

## 8. Common mistakes
### Mistake 1: Using it on Python older than 3.13
Import it from `typing_extensions` instead.

---

## 10. Related concepts
- TypeGuard
- Type Narrowing
- Union

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
