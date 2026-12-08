---
title: "Decorator Concepts"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A decorator is a callable that takes a function and returns a new function that usually wraps the original with extra behaviour.**

```python
def shout(fn):
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs).upper()
    return wrapper

@shout
def greet(name):
    return f"hello {name}"

print(greet("pip"))
```

```text
HELLO PIP
```

---

## 2. Why does it exist?
You add logging, timing, caching or access checks without touching the original function's code, and reuse that logic everywhere.

---

## 4. How does it work?
`@shout` above `def greet` is exactly `greet = shout(greet)`. Functions are first-class objects, so they can be passed in and returned.

```python
def shout(fn):
    return lambda *a, **k: fn(*a, **k).upper()

def greet(): return "hi"
greet = shout(greet)
print(greet())
```

```text
HI
```
> 🧠 **Remember:** a decorator runs **once, at definition time**; the wrapper it returns runs on every call.

---

## 8. Common mistakes
### Mistake 1: Forgetting to return the wrapper
The decorated name becomes `None`.

### Mistake 2: Forgetting to return the original result inside the wrapper
Calls then return `None`.

---

## 10. Related concepts
- Function Decorators
- `functools.wraps()`
- Closures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
