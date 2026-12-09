---
title: "Circular References"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**A circular reference is a loop of references, such as a parent that points to a child that points back.**

```python
class Parent:
    def __init__(self): self.child = None
class Child:
    def __init__(self, parent): self.parent = parent

p = Parent(); p.child = Child(p)
print(p.child.parent is p)
```

```text
True
```

---

## 2. Why does it exist?
They are normal in trees, graphs and observers. They only matter for memory when many such structures are created and dropped.

---

## 4. How does it work?
The cycle collector will clean them. To avoid relying on it, make the back-reference weak with `weakref.ref` or `weakref.proxy`.
> 🧠 **Remember:** strong both ways = needs the cycle collector.

---

## 8. Common mistakes
### Mistake 1: Using `__del__` inside cycles on very old Pythons
Before 3.4, objects with `__del__` in a cycle were never freed.

---

## 10. Related concepts
- Reference Cycles
- Weak References
- Garbage Collection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
