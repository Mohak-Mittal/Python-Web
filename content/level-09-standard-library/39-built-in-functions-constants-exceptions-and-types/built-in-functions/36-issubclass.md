---
title: "issubclass()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`issubclass(cls, parent)` checks whether a class inherits from another.**

```python
class A: ...
class B(A): ...
print(issubclass(B, A), issubclass(A, B), issubclass(bool, int), issubclass(B, (str, A)))
```

```text
True False True True
```

---

## 2. Why does it exist?
Use it to validate that a class passed to your API fits your interface.

---

## 6. Parameters and return values
### Parameters and returns
- `cls`: a class.
- `parent`: class or tuple of classes.
- Returns `bool`; `TypeError` if `cls` isn't a class.
> 🧠 **Remember:** a class is a subclass of itself.

---

## 8. Common mistakes
### Mistake 1: Passing an instance
`issubclass(B(), A)` raises `TypeError`.

---

## 10. Related concepts
- isinstance()
- type()
- object()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
