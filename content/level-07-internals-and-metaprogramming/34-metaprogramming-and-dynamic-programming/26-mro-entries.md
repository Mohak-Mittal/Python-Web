---
title: "__mro_entries__()"
type: python-method
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`__mro_entries__(self, bases)` lets a non-class object in a base-class list substitute real classes when a class is created.**

```python
class Base:
    def hi(self): return "hi"

class Alias:
    def __mro_entries__(self, bases):
        return (Base,)

class Child(Alias()):
    pass
print(Child.__mro__[1].__name__, Child().hi())
print(Child.__orig_bases__[0].__class__.__name__)
```

```text
Base hi
Alias
```

---

## 2. Why does it exist?
It powers generics: `class X(Generic[T])` or `class Y(list[int])` work because those alias objects convert themselves to real bases.

---

## 4. How does it work?
Python (PEP 560) checks each base: if it is not a class and has `__mro_entries__`, the returned tuple replaces it, and the original is saved in `__orig_bases__`. It is rarely needed outside typing libraries.

---

## 8. Common mistakes
### Mistake 1: Returning a non-tuple
It must return a tuple of classes.

---

## 10. Related concepts
- __class_getitem__()
- Class Creation Hooks
- Metaclasses

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
