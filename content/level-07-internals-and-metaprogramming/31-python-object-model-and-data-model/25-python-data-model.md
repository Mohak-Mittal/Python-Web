---
title: "Python Data Model"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**The Python data model is the set of special (dunder) methods that let your objects work with built-in syntax and functions.**

```python
class Vec:
    def __init__(self, x, y): self.x, self.y = x, y
    def __add__(self, o): return Vec(self.x + o.x, self.y + o.y)
    def __repr__(self): return f"Vec({self.x}, {self.y})"
    def __len__(self): return 2
    def __bool__(self): return bool(self.x or self.y)

print(Vec(1, 2) + Vec(3, 4), len(Vec(0, 0)), bool(Vec(0, 0)))
```

```text
Vec(4, 6) 2 False
```

---

## 2. Why does it exist?
By implementing a few dunders, your class feels native: it supports `+`, `len`, `for`, `with` and more.

---

## 4. How does it work?
Common groups: representation (`__repr__`, `__str__`), arithmetic, comparison, containers, iteration, context managers, callables, attribute access.
> 🧠 **Remember:** never call dunders directly; use the syntax or built-in.

---

## 8. Common mistakes
### Mistake 1: Skipping `__repr__`
Debugging output becomes an unhelpful address.

---

## 10. Related concepts
- Special Method Lookup
- Object Equality
- Python Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
