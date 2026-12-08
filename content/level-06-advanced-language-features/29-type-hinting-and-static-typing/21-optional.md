---
title: "Optional"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Optional[X]` means `X` or `None`; it does not mean the parameter is optional.**

```python
from typing import Optional, get_args

print(Optional[int] == (int | None))
print(get_args(Optional[int]))

def f(x: Optional[int] = None) -> int:
    return 0 if x is None else x

print(f(), f(5))
```

```text
True
(<class 'int'>, <class 'NoneType'>)
0 5
```

---

## 2. Why does it exist?
It marks values that may be missing. The name misleads: a parameter with a default still needs `Optional` only if `None` is a valid value.

---

## 4. How does it work?
In 3.10+ prefer `int | None`; it is shorter and needs no import. A checker forces a `None` check before use.
> ⚠️ **Watch out:** `def f(x: Optional[int])` still requires the caller to pass `x`.

---

## 8. Common mistakes
### Mistake 1: Treating `Optional` as "may be omitted"
Omission needs a default value; `Optional` only allows `None`.

---

## 10. Related concepts
- Union
- Union Operator |
- None

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
