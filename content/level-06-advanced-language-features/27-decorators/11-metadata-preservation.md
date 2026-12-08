---
title: "Metadata Preservation"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**Metadata preservation means a decorated function still reports its original name, docstring, annotations and signature.**

```python
import functools
def plain(fn):
    def wrapper(*a, **k): return fn(*a, **k)
    return wrapper
def good(fn):
    @functools.wraps(fn)
    def wrapper(*a, **k): return fn(*a, **k)
    return wrapper

@plain
def one(): "doc one"
@good
def two(): "doc two"
print(one.__name__, two.__name__, two.__doc__)
```

```text
wrapper two doc two
```

---

## 2. Why does it exist?
Good metadata keeps tracebacks readable, documentation tools accurate and frameworks (Flask routes, pytest fixtures) working.

---

## 4. How does it work?
`functools.wraps` is the tool. For decorated *classes*, use `functools.update_wrapper` or return the original class. `__wrapped__` lets you reach the undecorated function.

---

## 8. Common mistakes
### Mistake 1: Relying on `wrapper.__name__` for routing or registry keys
Flask-style frameworks then see every route as `wrapper`.

---

## 10. Related concepts
- `functools.wraps()`
- Function Introspection
- Function Attributes

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
