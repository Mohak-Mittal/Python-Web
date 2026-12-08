---
title: "Exception Handling in Context Managers"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`__exit__` receives any exception raised in the block and can suppress it by returning a true value.**

```python
class Ignore:
    def __init__(self, *types): self.types = types
    def __enter__(self): return self
    def __exit__(self, et, ev, tb):
        return et is not None and issubclass(et, self.types)

with Ignore(KeyError):
    {}["x"]
print("survived")
```

```text
survived
```

---

## 2. Why does it exist?
Context managers can implement policies: retry, rollback a transaction, or ignore expected errors.

---

## 4. How does it work?
The standard library has `contextlib.suppress(KeyError)` for exactly this. If `__exit__` returns falsy, the exception continues to propagate after cleanup.

```python
from contextlib import suppress
with suppress(FileNotFoundError):
    open("missing.txt")
print("ok")
```

```text
ok
```

---

## 8. Common mistakes
### Mistake 1: Suppressing all exceptions
Swallowing `Exception` hides real bugs; filter on type.

---

## 10. Related concepts
- `__exit__()`
- `contextlib.suppress`
- Exception Handling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
