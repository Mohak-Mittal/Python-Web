---
title: "Interning"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Interning stores one shared copy of certain immutable values so equal ones can be the same object.**

```python
import sys
a = sys.intern("hello world")
b = sys.intern("hello " + "world")
print(a is b)
```

```text
True
```

---

## 2. Why does it exist?
It saves memory and makes comparisons fast: identity checks replace character-by-character ones. Python interns small ints, identifier-like strings and some constants automatically.

---

## 4. How does it work?
Which values are interned is an implementation detail and can change between versions. Never use `is` to compare strings or numbers; use `==`.
> ⚠️ **Watch out:** `is` may be True for small values and False for large ones.

---

## 8. Common mistakes
### Mistake 1: Comparing strings with `is`
It works by accident, then breaks.

---

## 10. Related concepts
- String Interning
- Integer Caching
- Object Allocation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
