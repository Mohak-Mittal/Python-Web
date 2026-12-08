---
title: "functools.wraps()"
type: python-function
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`functools.wraps(fn)` copies the original function's name, docstring and other metadata onto a decorator's wrapper.**

```python
import functools

def deco(fn):
    @functools.wraps(fn)
    def wrapper(*a, **k):
        return fn(*a, **k)
    return wrapper

@deco
def add(a, b):
    "Add two numbers."
    return a + b

print(add.__name__, add.__doc__)
```

```text
add Add two numbers.
```

---

## 2. Why does it exist?
Without it, debuggers, `help()`, loggers and tools like `pytest` see the useless name `wrapper`.

---

## 4. How does it work?
`wraps` copies `__module__`, `__name__`, `__qualname__`, `__doc__`, `__annotations__`, updates `__dict__` and sets `__wrapped__`, which lets `inspect.signature` look through to the original.

```python
import functools, inspect
def deco(fn):
    @functools.wraps(fn)
    def w(*a, **k): return fn(*a, **k)
    return w
@deco
def f(x, y=1): pass
print(inspect.signature(f), f.__wrapped__.__name__)
```

```text
(x, y=1) f
```
> 💡 **Tip:** make `@functools.wraps(fn)` a reflex in every wrapper.

---

## 8. Common mistakes
### Mistake 1: Putting `wraps` on the decorator instead of the wrapper
It belongs directly above the inner `def wrapper`.

---

## 10. Related concepts
- Metadata Preservation
- Function Decorators
- Function Introspection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
