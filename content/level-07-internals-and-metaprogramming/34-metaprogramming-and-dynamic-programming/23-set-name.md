---
title: "__set_name__()"
type: python-method
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`__set_name__(self, owner, name)` is called on an attribute object when its class is created, telling it the name it was assigned to.**

```python
class Field:
    def __set_name__(self, owner, name):
        print(f"{name} defined on {owner.__name__}")
        self.name = name

class Model:
    title = Field()
    author = Field()

print(Model.title.name)
```

```text
title defined on Model
author defined on Model
title
```

---

## 2. Why does it exist?
Before 3.6, descriptors had to be told their names by hand or by a metaclass. Now they learn it automatically.

---

## 4. How does it work?
Python calls it for each class-body attribute that defines it, right after the class object is created, in definition order. It does not fire for attributes added later with `setattr`; call it yourself then.

---

## 8. Common mistakes
### Mistake 1: Adding a descriptor after class creation
`Model.extra = Field()` does not trigger `__set_name__`.

---

## 10. Related concepts
- Descriptor-Based Metaprogramming
- Class Creation Hooks
- __init_subclass__()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
