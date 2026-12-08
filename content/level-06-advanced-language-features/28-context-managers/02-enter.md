---
title: "__enter__()"
type: python-method
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`__enter__(self)` runs when the `with` block starts and its return value is what `as` binds.**

```python
class Timer:
    def __enter__(self):
        print("start")
        return self
    def __exit__(self, *a): print("stop")

with Timer() as t:
    print(type(t).__name__)
```

```text
start
Timer
stop
```

---

## 2. Why does it exist?
It is where you acquire the resource (open, lock, connect) and decide what the caller gets.

---

## 4. How does it work?
Return `self` for objects that are their own handle, or some other object (like a file) for wrappers. Failure inside `__enter__` means `__exit__` is **not** called.

---

## 8. Common mistakes
### Mistake 1: Acquiring resources in `__init__` instead
Then they are held even if the `with` block is never entered.

---

## 10. Related concepts
- `__exit__()`
- Context Manager Protocol
- `with` Statement

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
