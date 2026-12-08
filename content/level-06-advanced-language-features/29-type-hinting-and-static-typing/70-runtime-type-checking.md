---
title: "Runtime Type Checking"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Runtime type checking verifies actual values against hints while the program runs, which Python does not do by default.**

```python
from typing import get_type_hints

def checked(fn):
    hints = get_type_hints(fn)
    def wrapper(*args):
        for (name, t), v in zip(hints.items(), args):
            if not isinstance(v, t):
                raise TypeError(f"{name} must be {t.__name__}")
        return fn(*args)
    return wrapper

@checked
def double(x: int) -> int:
    return x * 2

print(double(4))
try:
    double("ab")
except TypeError as e:
    print(e)
```

```text
8
x must be int
```

---

## 2. Why does it exist?
Use it at trust boundaries: user input, files and network data. Libraries such as pydantic and beartype do this robustly.

---

## 4. How does it work?
`isinstance` cannot check `list[int]` directly; real libraries walk the structure. Runtime checks cost time, so apply them where data enters.
> 🎯 **Real world:** validate data at the edges, trust types inside.

---

## 8. Common mistakes
### Mistake 1: Using isinstance with a subscripted generic
`isinstance(x, list[int])` raises `TypeError`.

---

## 10. Related concepts
- Static versus Runtime Type Checking
- get_type_hints()
- runtime_checkable

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
