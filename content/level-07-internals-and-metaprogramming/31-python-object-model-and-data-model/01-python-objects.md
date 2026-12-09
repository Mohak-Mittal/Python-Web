---
title: "Python Objects"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**In Python everything is an object: each value has an identity, a type and (usually) attributes and methods.**

```python
for v in (5, "hi", [1], len, int):
    print(type(v).__name__, hasattr(v, "__class__"))
print((5).bit_length(), "hi".upper())
```

```text
int True
str True
list True
builtin_function_or_method True
type True
3 HI
```

---

## 2. Why does it exist?
This uniformity means numbers, functions and classes can all be passed around, stored and inspected the same way.

---

## 4. How does it work?
An object bundles three things: identity (`id`), type (`type`) and value. Even functions and classes are objects, so you can put them in lists or dicts.
> 🧠 **Remember:** names refer to objects; objects don't know their names.

---

## 8. Common mistakes
### Mistake 1: Thinking variables hold values
They hold references to objects.

---

## 10. Related concepts
- Values and Types
- Object Identity
- Object References

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
