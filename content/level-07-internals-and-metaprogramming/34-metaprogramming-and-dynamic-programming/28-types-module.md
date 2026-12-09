---
title: "types Module"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**The `types` module names the built-in types of functions, modules and more, and offers helpers like `SimpleNamespace`, `MethodType` and `new_class`.**

```python
import types
def f(): pass
print(isinstance(f, types.FunctionType))
ns = types.SimpleNamespace(a=1, b=2)
ns.c = 3
print(ns)
mod = types.ModuleType("fake")
mod.value = 9
print(mod.value, mod.__name__)
```

```text
True
namespace(a=1, b=2, c=3)
9 fake
```

---

## 2. Why does it exist?
It is the toolbox for creating functions, modules and classes dynamically, and for checking what kind of callable you have.

---

## 4. How does it work?
`types.new_class(name, bases, kwds, exec_body)` creates classes honoring metaclasses and `__prepare__`, unlike bare `type()` in complex cases. `MethodType(func, obj)` binds a function to an object.
```python
import types
K = types.new_class("K", (), {}, lambda ns: ns.update(x=5))
print(K.x, K.__name__)
```

```text
5 K
```

---

## 8. Common mistakes
### Mistake 1: Using `type(f) == type(lambda: 0)` checks
Use `types.FunctionType` or `callable()`.

---

## 10. Related concepts
- Dynamic Method Creation
- Dynamic Class Creation
- Metaclasses

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
