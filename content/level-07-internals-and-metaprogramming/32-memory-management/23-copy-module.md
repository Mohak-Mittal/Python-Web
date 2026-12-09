---
title: "copy Module"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**The `copy` module provides `copy()` for shallow copies and `deepcopy()` for deep ones.**

```python
import copy

class Box:
    def __init__(self, items): self.items = items

b = Box([1, [2]])
s, d = copy.copy(b), copy.deepcopy(b)
print(s.items is b.items, d.items is b.items)
```

```text
True False
```

---

## 2. Why does it exist?
It works on almost any object, including your own classes and dataclasses, and also offers `copy.replace()` in Python 3.13.

---

## 4. How does it work?
Customise with `__copy__`, `__deepcopy__(memo)`, or `__reduce__`. Immutable atoms (ints, strings, tuples of them) are returned as is.

---

## 6. Parameters and return values
### Parameters and returns
- `copy.copy(x)`: new shallow copy.
- `copy.deepcopy(x, memo=None)`: new deep copy; `memo` tracks already-copied objects.
> 🧠 **Remember:** copy = one level; deepcopy = all levels.

---

## 8. Common mistakes
### Mistake 1: Using `=` to copy
Assignment only adds another name.

---

## 10. Related concepts
- Shallow Copy
- Deep Copy
- Object Lifetime

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
