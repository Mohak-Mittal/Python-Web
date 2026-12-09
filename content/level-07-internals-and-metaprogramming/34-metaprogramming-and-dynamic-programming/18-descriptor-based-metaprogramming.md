---
title: "Descriptor-Based Metaprogramming"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Descriptor-based metaprogramming customizes attribute access by placing objects with `__get__`, `__set__` or `__delete__` on a class.**

```python
class Positive:
    def __set_name__(self, owner, name):
        self.name = "_" + name
    def __get__(self, obj, owner=None):
        return self if obj is None else getattr(obj, self.name)
    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError("must be positive")
        setattr(obj, self.name, value)

class Item:
    price = Positive()

i = Item()
i.price = 5
print(i.price)
try:
    i.price = -1
except ValueError as e:
    print(e)
```

```text
5
must be positive
```

---

## 2. Why does it exist?
One descriptor class can be reused across many attributes, giving validation and computed fields without repeating code. Properties, methods and `classmethod` all use this machinery.

---

## 4. How does it work?
Data descriptors (with `__set__`) take priority over instance dicts; non-data ones (only `__get__`) do not. `__set_name__` tells the descriptor which attribute name it was given.

---

## 8. Common mistakes
### Mistake 1: Storing the value on the descriptor itself
It is shared by all instances; store per-instance data on the instance.

---

## 10. Related concepts
- __set_name__()
- Decorator-Based Metaprogramming
- Metaclasses

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
