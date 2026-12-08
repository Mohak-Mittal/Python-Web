---
title: "typing Module"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**The `typing` module is the standard-library home of the special forms and helpers used for type hints, like `Any`, `Union`, `Protocol` and `TypeVar`.**

```python
import typing
print(typing.Any, typing.Optional[int])
print(typing.get_type_hints(lambda: None))
```

```text
typing.Any typing.Optional[int]
{}
```

---

## 2. Why does it exist?
Many hint constructs need more than built-in classes can express. Since 3.9 plain `list[int]` and since 3.10 `int | None` need no import, but `typing` still supplies the rest.

---

## 4. How does it work?
Common names: `Any`, `Literal`, `Final`, `TypedDict`, `Protocol`, `TypeVar`, `Callable`, `cast`, `TYPE_CHECKING`. Deprecated aliases like `typing.List` and `typing.Dict` still work but prefer built-ins.
```python
from typing import TYPE_CHECKING
print(TYPE_CHECKING)  # False at runtime, True for checkers
```

```text
False
```
> 🧠 **Remember:** `TYPE_CHECKING` is `False` at runtime, so imports under it are only for checkers.

---

## 8. Common mistakes
### Mistake 1: Using `typing.List[int]` in new code
Use `list[int]` (3.9+).

---

## 10. Related concepts
- Built-in Generic Types
- Union
- Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
