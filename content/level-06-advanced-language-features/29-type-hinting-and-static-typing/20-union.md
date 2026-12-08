---
title: "Union"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Union[X, Y]` means "either X or Y"; the modern spelling is `X | Y`.**

```python
from typing import Union, get_args

IntOrStr = Union[int, str]
print(get_args(IntOrStr))

def show(x: IntOrStr) -> str:
    if isinstance(x, int):
        return f"int:{x}"
    return f"str:{x}"

print(show(1), show("a"))
```

```text
(<class 'int'>, <class 'str'>)
int:1 str:a
```

---

## 2. Why does it exist?
Values often come in a few shapes (id as int or str). A union lists them so the checker makes you handle each.

---

## 4. How does it work?
Unions flatten and drop duplicates: `Union[int, Union[str, int]]` is `Union[int, str]`. A checker only allows operations valid for every member until you narrow with `isinstance`.
> 🧠 **Remember:** `Union[X, None]` is `Optional[X]`; in 3.10+ write `X | None`.

---

## 8. Common mistakes
### Mistake 1: Using a method of only one member
`x.upper()` on `int | str` is flagged until narrowed.

---

## 10. Related concepts
- Optional
- Union Operator |
- Type Narrowing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
