---
title: "TypeGuard"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A `TypeGuard[T]` function returns a bool and tells the checker that, when it is `True`, the argument is a `T`.**

```python
from typing import TypeGuard

def is_str_list(xs: list[object]) -> TypeGuard[list[str]]:
    return all(isinstance(x, str) for x in xs)

data: list[object] = ["a", "b"]
if is_str_list(data):
    print(" ".join(data))
```

```text
a b
```

---

## 2. Why does it exist?
Some checks are too complex for `isinstance` to express. A guard function carries your runtime test into the type checker.

---

## 4. How does it work?
When the guard returns `False`, the checker learns nothing. Python does not verify that your function tells the truth.
> ⚠️ **Watch out:** a wrong guard silently lies to the checker.

---

## 8. Common mistakes
### Mistake 1: Expecting narrowing in the False branch
Use `TypeIs` (3.13) if you need that.

---

## 10. Related concepts
- TypeIs
- Type Narrowing
- Static Type Checking

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
