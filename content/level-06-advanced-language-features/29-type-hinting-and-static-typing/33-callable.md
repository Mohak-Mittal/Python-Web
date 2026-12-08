---
title: "Callable"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Callable[[A, B], R]` hints something you can call with args of types A and B, returning R.**

```python
from collections.abc import Callable

def apply(f: Callable[[int, int], int], a: int, b: int) -> int:
    return f(a, b)

print(apply(lambda x, y: x + y, 2, 3))
import operator
print(apply(operator.mul, 2, 3))
```

```text
5
6
```

---

## 2. Why does it exist?
Functions are first-class values, so higher-order functions (callbacks, decorators) need a hint for them.

---

## 4. How does it work?
`Callable[..., R]` accepts any arguments; `Callable[[], R]` takes none. It cannot express keyword names, defaults or `*args` precisely; use a `Protocol` with `__call__`, or `ParamSpec` for decorators.
```python
from collections.abc import Callable
print(Callable[[int], str].__args__)
```

```text
(<class 'int'>, <class 'str'>)
```

---

## 8. Common mistakes
### Mistake 1: Writing `Callable[int, str]`
The parameter list needs brackets: `Callable[[int], str]`.

---

## 10. Related concepts
- ParamSpec
- Protocol
- Generic Functions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
