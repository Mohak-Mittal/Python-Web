---
title: "bool()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`bool(x)` converts a value to `True` or `False` using its truthiness.**

```python
print(bool(0), bool(""), bool([]), bool(None))
print(bool(1), bool("0"), bool([0]), bool(-1))
```

```text
False False False False
True True True True
```

---

## 2. Why does it exist?
Falsy values: `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`, `None`, `False`. Everything else is truthy (even `"0"`).

---

## 6. Parameters and return values
### Parameters and returns
- `x`: any object (default `False`).
- Returns `bool`. Classes can define `__bool__` or `__len__`.
> ⚠️ **Watch out:** `bool("False")` is `True`.

---

## 8. Common mistakes
### Mistake 1: Parsing text with `bool()`
Non-empty strings are always true.

---

## 10. Related concepts
- all()
- any()
- Built-in Constants

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
