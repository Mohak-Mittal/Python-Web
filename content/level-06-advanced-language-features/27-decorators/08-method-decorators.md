---
title: "Method Decorators"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A method decorator wraps a function defined in a class; the wrapper receives `self` as its first positional argument.**

```python
def logged(fn):
    def wrapper(self, *a, **k):
        print("calling", fn.__name__)
        return fn(self, *a, **k)
    return wrapper

class Calc:
    @logged
    def add(self, a, b): return a + b

print(Calc().add(2, 3))
```

```text
calling add
5
```

---

## 2. Why does it exist?
Class methods get shared behaviour like access checks, caching or logging with one line each.

---

## 4. How does it work?
Using `*args, **kwargs` in the wrapper passes `self` through automatically. Decorators like `@property` and `@staticmethod` are method decorators too.

---

## 8. Common mistakes
### Mistake 1: Dropping `self` in the wrapper
`def wrapper(a, b)` would receive `self` as `a`.

---

## 10. Related concepts
- Function Decorators
- `@property`
- `@classmethod`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
