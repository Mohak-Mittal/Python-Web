---
title: "Context Manager Protocol"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**The context manager protocol is the pair of methods `__enter__` and `__exit__` that the `with` statement calls around a block.**

```python
class Demo:
    def __enter__(self):
        print("enter")
        return "resource"
    def __exit__(self, exc_type, exc, tb):
        print("exit")

with Demo() as r:
    print("inside", r)
```

```text
enter
inside resource
exit
```

---

## 2. Why does it exist?
It guarantees setup and cleanup happen as a pair, even when errors occur, replacing `try/finally` boilerplate.

---

## 4. How does it work?
`with X as v:` calls `X.__enter__()`, binds its return value to `v`, runs the block, then always calls `X.__exit__(type, value, traceback)`.
> 🧠 **Remember:** `__exit__` runs on success *and* on exceptions.

---

## 8. Common mistakes
### Mistake 1: Forgetting to return `self` from `__enter__`
Then `as v` gets `None`.

---

## 10. Related concepts
- `__enter__()`
- `__exit__()`
- `with` Statement

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
