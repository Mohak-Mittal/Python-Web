---
title: "__delete__()"
type: python-method
level: 7
topic: 31
tags: []
---

## 1. What is it?
**`__delete__(self, obj)` runs when `del obj.attr` targets a descriptor on the class.**

```python
class Guard:
    def __delete__(self, obj):
        print("deleting")
class C: g = Guard()
del C().g
```

```text
deleting
```

---

## 2. Why does it exist?
It lets you clean up or forbid deletion.

---

## 4. How does it work?
Raise `AttributeError` to prevent deletion. Like `__set__`, defining it makes the object a data descriptor.

---

## 8. Common mistakes
### Mistake 1: Forgetting it's needed for `del`
Without it `del obj.attr` raises `AttributeError`.

---

## 10. Related concepts
- __set__()
- Data Descriptors

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
