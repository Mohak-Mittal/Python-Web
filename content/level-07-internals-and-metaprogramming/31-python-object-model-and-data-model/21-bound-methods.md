---
title: "Bound Methods"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**A bound method is a function paired with the instance it was accessed from, so calling it passes that instance as `self`.**

```python
class C:
    def hi(self): return "hi from " + type(self).__name__
c = C()
m = c.hi
print(m())
print(m.__self__ is c, m.__func__ is C.hi)
```

```text
hi from C
True True
```

---

## 2. Why does it exist?
You can store `c.hi` in a variable or pass it as a callback, and it remembers its instance.

---

## 4. How does it work?
`__self__` is the instance, `__func__` the underlying function. Each attribute access creates a new bound method object.

---

## 8. Common mistakes
### Mistake 1: Comparing with `is`
`c.hi is c.hi` is False; use `==`.

---

## 10. Related concepts
- Method Binding
- Descriptor Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
