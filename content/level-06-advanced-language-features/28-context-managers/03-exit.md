---
title: "__exit__()"
type: python-method
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`__exit__(self, exc_type, exc, tb)` runs when the block ends; returning a true value suppresses any exception.**

```python
class Quiet:
    def __enter__(self): return self
    def __exit__(self, exc_type, exc, tb):
        print("saw", exc_type.__name__ if exc_type else None)
        return True

with Quiet():
    1 / 0
print("continued")
```

```text
saw ZeroDivisionError
continued
```

---

## 2. Why does it exist?
It does cleanup and can inspect or swallow errors, which is how `with open(...)` closes a file whatever happens.

---

## 4. How does it work?
When no exception occurred, all three arguments are `None`. Return `False`/`None` to let an exception propagate.
> ⚠️ **Watch out:** returning `True` hides *every* exception, so be selective: check `exc_type` first.

---

## 8. Common mistakes
### Mistake 1: Always returning `True`
It silently eats bugs.

---

## 10. Related concepts
- `__enter__()`
- Exception Handling in Context Managers
- `contextlib`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
