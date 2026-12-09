---
title: "Class Definition Execution"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**A `class` statement runs its body like a function in a fresh namespace, then calls the metaclass with that namespace to build the class.**

```python
print("before")
class C:
    print("body runs now")
    x = 1
    def m(self): pass
print("after", sorted(k for k in vars(C) if not k.startswith("__")))
```

```text
before
body runs now
after ['m', 'x']
```

---

## 2. Why does it exist?
Knowing the body executes immediately explains why code in a class body runs at import time.

---

## 4. How does it work?
Steps: choose the metaclass, run `__prepare__`, execute the body, call `metaclass(name, bases, ns)`, then apply class decorators. Methods are plain functions stored in the namespace.

---

## 8. Common mistakes
### Mistake 1: Expecting class-body code to wait for instances
It runs once, when the class is defined.

---

## 10. Related concepts
- Decorator Evaluation Order
- Metaprogramming Basics

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
