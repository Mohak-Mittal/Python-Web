---
title: "Non-Data Descriptors"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**A non-data descriptor defines only `__get__`, so an instance attribute with the same name overrides it.**

```python
class D:
    def __get__(self, obj, owner): return "from descriptor"
class C: x = D()
c = C()
print(c.x)
c.__dict__["x"] = "instance"
print(c.x)
```

```text
from descriptor
instance
```

---

## 2. Why does it exist?
Functions are non-data descriptors, which is why you can shadow a method on one instance.

---

## 4. How does it work?
Lookup order: data descriptor, instance dict, non-data descriptor/class attribute.

---

## 8. Common mistakes
### Mistake 1: Expecting it to block assignment
Without `__set__`, assigning just writes to the instance.

---

## 10. Related concepts
- Data Descriptors
- Method Binding

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
