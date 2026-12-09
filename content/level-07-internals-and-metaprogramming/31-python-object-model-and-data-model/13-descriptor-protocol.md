---
title: "Descriptor Protocol"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**The descriptor protocol lets an object stored on a class customise attribute access through `__get__`, `__set__` and `__delete__`.**

```python
class Loud:
    def __get__(self, obj, owner):
        print("get")
        return 42

class C:
    x = Loud()

print(C().x)
```

```text
get
42
```

---

## 2. Why does it exist?
Properties, methods, `classmethod`, `staticmethod` and `__slots__` all work through descriptors.

---

## 4. How does it work?
Descriptors only work as **class** attributes. Python calls their methods during attribute lookup, passing the instance and owner class.

---

## 8. Common mistakes
### Mistake 1: Storing the descriptor on the instance
It is then treated as a plain value.

---

## 10. Related concepts
- Data Descriptors
- Non-Data Descriptors
- __get__()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
