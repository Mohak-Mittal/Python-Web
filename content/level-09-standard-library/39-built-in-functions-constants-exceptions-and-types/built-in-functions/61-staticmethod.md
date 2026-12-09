---
title: "staticmethod()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`staticmethod` makes a method that gets neither `self` nor `cls`; it's just a function stored in a class.**

```python
class Temp:
    @staticmethod
    def c_to_f(c): return c * 9 / 5 + 32

print(Temp.c_to_f(100), Temp().c_to_f(0))
```

```text
212.0 32.0
```

---

## 2. Why does it exist?
Use it for helpers that belong with the class conceptually but don't use its data. If it needs the class, use `classmethod`.

---

## 6. Parameters and return values
### Parameters and returns
- Used as `@staticmethod`.
- Callable on the class or an instance.
> 🧠 **Remember:** a module-level function is often simpler.

---

## 8. Common mistakes
### Mistake 1: Using it when you need `cls`
Subclasses won't be respected.

---

## 10. Related concepts
- classmethod()
- property()
- type()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
