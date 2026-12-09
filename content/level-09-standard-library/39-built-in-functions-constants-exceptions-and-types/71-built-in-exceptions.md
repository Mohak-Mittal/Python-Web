---
title: "Built-in Exceptions"
type: python-concept
level: 9
topic: 39
tags: []
---

## 1. What is it?
**Built-in exceptions are the ready-made error classes, all inheriting from `BaseException`, that Python raises for common problems.**

```python
for exc in (ValueError, KeyError, ZeroDivisionError):
    print(exc.__name__, issubclass(exc, Exception))
print(KeyError.__mro__[1].__name__)
```

```text
ValueError True
KeyError True
ZeroDivisionError True
LookupError
```

---

## 2. Why does it exist?
Catching the right class lets you handle only what you expect. `Exception` is the base for normal errors; `KeyboardInterrupt` and `SystemExit` derive from `BaseException` directly.

---

## 4. How does it work?
Common ones: `ValueError`, `TypeError`, `KeyError`, `IndexError`, `AttributeError`, `FileNotFoundError`, `StopIteration`, `ZeroDivisionError`. `KeyError` and `IndexError` share the parent `LookupError`.
> 🧠 **Remember:** catch specific exceptions; use `except Exception` only at boundaries.

---

## 8. Common mistakes
### Mistake 1: A bare `except:`
It also catches Ctrl+C and `SystemExit`.

---

## 10. Related concepts
- Built-in Constants
- Built-in Types
- isinstance()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
