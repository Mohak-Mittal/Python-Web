---
title: "Decorator-Based Metaprogramming"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Decorator-based metaprogramming uses decorators to wrap, register or rewrite functions and classes right when they are defined.**

```python
registry = {}
def register(fn):
    registry[fn.__name__] = fn
    return fn

@register
def ping(): return "pong"

def add_repr(cls):
    cls.__repr__ = lambda self: f"<{cls.__name__} object>"
    return cls

@add_repr
class Widget: pass

print(registry["ping"](), Widget())
```

```text
pong <Widget object>
```

---

## 2. Why does it exist?
Decorators are the most approachable way to alter behavior: logging, caching, plugin registries and class tweaks.

---

## 4. How does it work?
A decorator is any callable that takes a function or class and returns something to put in its place. Class decorators modify classes after creation, so they are usually simpler than metaclasses.
> 🎯 **Real world:** `@dataclass` is a class decorator that writes `__init__` and `__repr__` for you.

---

## 8. Common mistakes
### Mistake 1: Forgetting to return the object
A decorator that returns nothing replaces the function with `None`.

---

## 10. Related concepts
- Metaprogramming
- Class Creation Hooks
- Descriptor-Based Metaprogramming

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
