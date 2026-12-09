---
title: "Values and Types"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**An object's type decides what it can do; its value is the data it holds, and Python checks types at runtime, not at assignment.**

```python
x = 3
print(type(x).__name__, x)
x = "three"
print(type(x).__name__, x)
try:
    3 + "3"
except TypeError as e:
    print("TypeError")
```

```text
int 3
str three
TypeError
```

---

## 2. Why does it exist?
Names are untyped labels; the objects they point to are strongly typed. That's dynamic yet strict.

---

## 4. How does it work?
Rebinding a name to another type is fine. Mixing incompatible types in an operation raises `TypeError`. Type hints are not enforced.

---

## 8. Common mistakes
### Mistake 1: Confusing dynamic with weak typing
`"3" + 3` fails; Python doesn't coerce.

---

## 10. Related concepts
- type()
- Python Objects
- isinstance()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
