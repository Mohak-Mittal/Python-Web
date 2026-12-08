---
title: "NoReturn"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`NoReturn` marks a function that never returns normally: it always raises or exits.**

```python
from typing import NoReturn

def fail(msg: str) -> NoReturn:
    raise RuntimeError(msg)

try:
    fail("boom")
except RuntimeError as e:
    print(e)
```

```text
boom
```

---

## 2. Why does it exist?
It tells checkers that code after the call is unreachable, which helps flow analysis (e.g. an `else: fail()` branch).

---

## 4. How does it work?
```python
from typing import NoReturn
import sys
def die() -> NoReturn:
    sys.exit(1)
print("defined, not called")
```

```text
defined, not called
```
Do not use it for a function that returns `None`; that is `-> None`.

---

## 8. Common mistakes
### Mistake 1: Using `NoReturn` for functions that just return nothing
That is `None`. `NoReturn` means control never comes back.

---

## 10. Related concepts
- Never
- Return Type Annotations
- Type Narrowing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
