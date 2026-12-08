---
title: "Never"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Never` (3.11+) is the bottom type: it has no values, used for impossible code paths and functions that never return.**

```python
from typing import Never, assert_never

def handle(x: int | str) -> str:
    if isinstance(x, int):
        return "int"
    elif isinstance(x, str):
        return "str"
    else:
        assert_never(x)

print(handle(1), handle("a"))
```

```text
int str
```

---

## 2. Why does it exist?
`assert_never` in the final branch makes the checker prove you handled every case; adding a new union member then produces an error at that line.

---

## 4. How does it work?
`Never` and `NoReturn` mean the same to checkers; `NoReturn` is used for return types, `Never` for the "no value" idea generally. At runtime `assert_never` raises `AssertionError`.
> 🎯 **Real world:** exhaustive `match`/`if` chains over enums or literals.

---

## 8. Common mistakes
### Mistake 1: Reaching `assert_never` with a missed case
The checker flags the argument as not `Never`.

---

## 10. Related concepts
- NoReturn
- Literal
- Type Narrowing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
