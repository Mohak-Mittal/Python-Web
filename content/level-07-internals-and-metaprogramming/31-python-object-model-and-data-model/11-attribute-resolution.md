---
title: "Attribute Resolution"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**Attribute resolution is the order Python searches to find `obj.name`: data descriptors on the type, instance dict, then non-data descriptors and class attributes.**

```python
class A:
    v = "class"
a = A()
print(a.v)
a.v = "instance"
print(a.v, A.v)
del a.v
print(a.v)
print([c.__name__ for c in A.__mro__])
```

```text
class
instance class
class
['A', 'object']
```

---

## 2. Why does it exist?
It explains why instance attributes shadow class ones and how inheritance finds methods.

---

## 4. How does it work?
The class is searched through its MRO (method resolution order). If nothing is found, `__getattr__` is tried as a last resort.

---

## 8. Common mistakes
### Mistake 1: Assuming assigning on an instance changes the class
It creates a new instance attribute.

---

## 10. Related concepts
- Attribute Access Protocol
- Descriptor Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
