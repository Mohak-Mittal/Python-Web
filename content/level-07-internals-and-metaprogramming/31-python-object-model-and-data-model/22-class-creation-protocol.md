---
title: "Class Creation Protocol"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**Class creation calls the metaclass with the name, bases and body namespace, producing the class object.**

```python
class Meta(type):
    def __new__(mcs, name, bases, ns):
        print("creating", name)
        return super().__new__(mcs, name, bases, ns)

class A(metaclass=Meta): pass
class B(A): pass
print(type(B).__name__)
```

```text
creating A
creating B
Meta
```

---

## 2. Why does it exist?
Metaclasses and `__init_subclass__` hook into this to register or validate classes.

---

## 4. How does it work?
Sequence: resolve bases, pick metaclass, `__prepare__`, run body, `meta(name, bases, ns)`, then `__set_name__` on attributes and `__init_subclass__` on the parent.

---

## 8. Common mistakes
### Mistake 1: Using a metaclass when `__init_subclass__` would do
It is simpler and less conflict-prone.

---

## 10. Related concepts
- type()
- Object Lifecycle

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
