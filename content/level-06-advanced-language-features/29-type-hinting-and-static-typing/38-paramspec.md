---
title: "ParamSpec"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`ParamSpec` captures a function's whole parameter list so decorators can pass it through unchanged.**

```python
from collections.abc import Callable
from typing import ParamSpec, TypeVar
import functools

P = ParamSpec("P")
R = TypeVar("R")

def logged(f: Callable[P, R]) -> Callable[P, R]:
    @functools.wraps(f)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        print("calling", f.__name__)
        return f(*args, **kwargs)
    return wrapper

@logged
def add(a: int, b: int = 0) -> int:
    return a + b

print(add(1, b=2))
```

```text
calling add
3
```

---

## 2. Why does it exist?
Without it a decorator returns `Callable[..., R]` and callers lose argument checking.

---

## 4. How does it work?
`P.args` and `P.kwargs` must be used together on `*args` and `**kwargs`. Python 3.10+. `Concatenate[int, P]` adds or removes leading parameters.
> 🧠 **Remember:** `ParamSpec` preserves *parameters*, `TypeVar` preserves *types*; decorators usually need both.

---

## 8. Common mistakes
### Mistake 1: Using `P.args` without `P.kwargs`
They are a pair.

---

## 10. Related concepts
- Callable
- TypeVar
- Generic Functions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
