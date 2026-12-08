---
title: "Decorators Returning Functions"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**Every function decorator returns a callable, normally a wrapper function, that replaces the original name.**

```python
def deco(fn):
    def wrapper(*a, **k):
        return fn(*a, **k)
    return wrapper

@deco
def f(): pass

print(f.__name__)
```

```text
wrapper
```

---

## 2. Why does it exist?
Understanding this explains why `__name__`, `help()` and introspection show the wrapper unless you copy metadata.

---

## 4. How does it work?
A decorator may also return something else, such as the same function after registering it, or an object with `__call__`.

```python
registry = []
def register(fn):
    registry.append(fn.__name__)
    return fn

@register
def a(): pass
@register
def b(): pass
print(registry)
```

```text
['a', 'b']
```

---

## 8. Common mistakes
### Mistake 1: Returning the call result instead of the function
`return fn()` runs the function at decoration time.

---

## 10. Related concepts
- `functools.wraps()`
- Metadata Preservation
- Closures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
