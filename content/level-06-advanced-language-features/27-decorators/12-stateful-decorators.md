---
title: "Stateful Decorators"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A stateful decorator remembers information between calls, using a closure variable, a function attribute or a class.**

```python
import functools

def counted(fn):
    @functools.wraps(fn)
    def wrapper(*a, **k):
        wrapper.calls += 1
        return fn(*a, **k)
    wrapper.calls = 0
    return wrapper

@counted
def hi(): pass

hi(); hi()
print(hi.calls)
```

```text
2
```

---

## 2. Why does it exist?
Counting calls, caching results and rate limiting all need memory that survives from one call to the next.

---

## 4. How does it work?
A class-based version stores state on `self`:

```python
class Counter:
    def __init__(self, fn):
        self.fn, self.n = fn, 0
    def __call__(self, *a, **k):
        self.n += 1
        return self.fn(*a, **k)

@Counter
def f(): return 1
f(); f(); f()
print(f.n)
```

```text
3
```

---

## 8. Common mistakes
### Mistake 1: Using `nonlocal` forgetfully
Rebinding a closure variable (`count += 1`) needs `nonlocal count`.

---

## 10. Related concepts
- Closures
- Function Attributes
- `@lru_cache`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
