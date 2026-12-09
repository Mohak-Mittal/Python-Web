---
title: "__init_subclass__()"
type: python-method
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`__init_subclass__` is a hook called on a parent class every time a subclass is defined, without needing a metaclass.**

```python
class Plugin:
    registry = []
    def __init_subclass__(cls, **kwargs):
        super().__init_subclass__(**kwargs)
        Plugin.registry.append(cls.__name__)

class A(Plugin): pass
class B(Plugin): pass
print(Plugin.registry)
```

```text
['A', 'B']
```

---

## 2. Why does it exist?
It covers the most common metaclass use cases, registries and validation, in plain, readable code (3.6+).

---

## 4. How does it work?
It is an implicit classmethod. Class keyword arguments flow into it:
```python
class Base:
    def __init_subclass__(cls, tag="none", **kw):
        super().__init_subclass__(**kw)
        cls.tag = tag
class Kid(Base, tag="blue"): pass
print(Kid.tag, Base.__dict__.get("tag"))
```

```text
blue None
```
> 🧠 **Remember:** It runs for subclasses, not for the class that defines it.

---

## 8. Common mistakes
### Mistake 1: Not calling `super().__init_subclass__(**kwargs)`
Cooperative inheritance breaks.

---

## 10. Related concepts
- Class Creation Hooks
- Metaclasses
- __set_name__()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
