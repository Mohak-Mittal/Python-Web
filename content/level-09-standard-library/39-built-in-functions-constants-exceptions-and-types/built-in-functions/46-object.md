---
title: "object()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`object` is the base class of every Python class; `object()` makes a plain, featureless instance.**

```python
o = object()
print(type(o).__name__, isinstance(5, object), isinstance(int, object))
print(object in int.__mro__)
SENTINEL = object()
print(SENTINEL is SENTINEL, SENTINEL == object())
```

```text
object True True
True
True False
```

---

## 2. Why does it exist?
A bare `object()` is a perfect unique "sentinel" value, e.g. to detect "argument not given".

---

## 4. How does it work?
You can't add attributes to a plain `object()`. All classes inherit `__eq__`, `__repr__`, `__hash__` and more from it.
> 🧠 **Remember:** everything is an object.

---

## 8. Common mistakes
### Mistake 1: Trying `o.x = 1` on `object()`
It raises `AttributeError`.

---

## 10. Related concepts
- type()
- super()
- isinstance()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
