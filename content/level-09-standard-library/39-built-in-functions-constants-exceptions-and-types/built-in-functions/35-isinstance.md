---
title: "isinstance()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`isinstance(obj, cls)` checks whether an object is an instance of a class (or any of a tuple of classes), including subclasses.**

```python
print(isinstance(5, int), isinstance(True, int), isinstance("a", (int, str)))
print(type(True) == int, isinstance(True, int))
```

```text
True True True
False True
```

---

## 2. Why does it exist?
Prefer it to `type(x) == ...` because it respects inheritance.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`, `cls` (class, tuple of classes, or a `|` union).
- Returns `bool`.
> ⚠️ **Watch out:** `bool` is a subclass of `int`, so `isinstance(True, int)` is `True`.

---

## 8. Common mistakes
### Mistake 1: Using `type(x) == list`
It rejects subclasses.

---

## 10. Related concepts
- issubclass()
- type()
- callable()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
