---
title: "Object Lifecycle"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**An object's lifecycle runs from creation (`__new__`, `__init__`) through use to destruction (`__del__`) when nothing refers to it.**

```python
class L:
    def __new__(cls):
        print("new"); return super().__new__(cls)
    def __init__(self): print("init")
    def __del__(self): print("del")
x = L()
x = None
print("after")
```

```text
new
init
del
after
```

---

## 2. Why does it exist?
Knowing the stages tells you where to set up and where to clean up.

---

## 4. How does it work?
`__new__` makes the object, `__init__` fills it, and `__del__` (a finalizer) runs just before memory is reclaimed. In CPython this happens right when the last reference goes.
> ⚠️ **Watch out:** don't rely on `__del__` for cleanup; use `with`.

---

## 8. Common mistakes
### Mistake 1: Doing essential cleanup in `__del__`
Timing is not guaranteed on other implementations.

---

## 10. Related concepts
- Class Creation Protocol
- Object Deallocation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
