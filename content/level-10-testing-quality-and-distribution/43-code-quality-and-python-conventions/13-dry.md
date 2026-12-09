---
title: "DRY"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**DRY, "Don't Repeat Yourself", says every piece of knowledge should live in one place.**

```python
# Repeated
def area_a(r): return 3.14159 * r * r
def area_b(r): return 3.14159 * r * r * 2

# DRY
import math
def circle_area(r): return math.pi * r ** 2
print(round(circle_area(2), 3), round(circle_area(2) * 2, 3))
```

```text
12.566 25.133
```

---

## 2. Why does it exist?
Duplicated code means duplicated bugs: you fix one copy and forget the other. Extract a function, constant or class.

---

## 4. How does it work?
Don't over-apply it: two pieces of code that look alike but change for different reasons should stay separate ("duplication is cheaper than the wrong abstraction").
> 🧠 **Remember:** wait for the third repetition before abstracting.

---

## 8. Common mistakes
### Mistake 1: Forcing unrelated code into one function
You end up with flags and special cases.

---

## 10. Related concepts
- KISS
- Refactoring
- Separation of Concerns

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
