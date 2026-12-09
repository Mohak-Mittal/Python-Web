---
title: "callable()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`callable(obj)` returns `True` if the object can be called like a function.**

```python
class Greeter:
    def __call__(self): return "hi"
print(callable(len), callable(Greeter), callable(Greeter()), callable(5))
```

```text
True True True False
```

---

## 2. Why does it exist?
Use it to accept either a value or a function (a "provider"), or to validate callbacks before storing them.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: anything.
- Returns `bool`; classes and instances with `__call__` count.
> 💡 **Tip:** classes are callable too (calling them builds instances).

---

## 8. Common mistakes
### Mistake 1: Assuming `True` means "safe to call"
Arguments may still be wrong.

---

## 10. Related concepts
- isinstance()
- getattr()
- hasattr()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
