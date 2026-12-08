---
title: "Generator Objects"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**A generator object is the iterator returned when you call a generator function or evaluate a generator expression.**

```python
def g():
    yield 1

obj = g()
print(type(obj).__name__, iter(obj) is obj)
print(hasattr(obj, "send"), hasattr(obj, "close"))
```

```text
generator True
True True
```

---

## 2. Why does it exist?
It carries the paused frame, so it can resume exactly where it left off, and it offers extra control methods.

---

## 4. How does it work?
Methods: `__next__()`, `send(value)`, `throw(exc)`, `close()`. Inspect state with `inspect.getgeneratorstate()`.

```python
import inspect
def g():
    yield 1
obj = g()
print(inspect.getgeneratorstate(obj))
next(obj)
print(inspect.getgeneratorstate(obj))
list(obj)
print(inspect.getgeneratorstate(obj))
```

```text
GEN_CREATED
GEN_SUSPENDED
GEN_CLOSED
```

---

## 8. Common mistakes
### Mistake 1: Reusing a finished generator
It stays empty. Call the generator function again for a fresh one.

---

## 10. Related concepts
- Generator State
- Iterator Exhaustion
- `send()`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
