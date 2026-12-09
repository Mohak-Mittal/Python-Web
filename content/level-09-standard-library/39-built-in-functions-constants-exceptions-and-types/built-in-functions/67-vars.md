---
title: "vars()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`vars(obj)` returns an object's `__dict__`: its attributes as a dictionary.**

```python
class P:
    def __init__(self): self.x, self.y = 1, 2
print(vars(P()))
print("x" in vars(P()))
```

```text
{'x': 1, 'y': 2}
True
```

---

## 2. Why does it exist?
It shows the instance's own data, useful for debugging, serialising simple objects or copying attributes.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: an object with `__dict__` (without arguments it acts like `locals()`).
- Returns a dict; objects using `__slots__` have none, so `TypeError`.
> 🧠 **Remember:** `vars(obj)` is `obj.__dict__`.

---

## 8. Common mistakes
### Mistake 1: Expecting class attributes
Only the instance's own attributes appear.

---

## 10. Related concepts
- dir()
- locals()
- getattr()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
