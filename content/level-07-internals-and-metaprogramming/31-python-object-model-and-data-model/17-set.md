---
title: "__set__()"
type: python-method
level: 7
topic: 31
tags: []
---

## 1. What is it?
**`__set__(self, obj, value)` runs when `obj.attr = value` targets a descriptor on the class.**

```python
class Upper:
    def __set_name__(self, o, n): self.n = "_" + n
    def __get__(self, obj, o=None): return getattr(obj, self.n, "")
    def __set__(self, obj, v): setattr(obj, self.n, v.upper())
class P: name = Upper()
p = P(); p.name = "ada"
print(p.name)
```

```text
ADA
```

---

## 2. Why does it exist?
Gives control over writes: validation, conversion, read-only enforcement.

---

## 4. How does it work?
Raise `AttributeError` in `__set__` for a read-only descriptor. Defining `__set__` makes it a data descriptor.

---

## 6. Parameters and return values
Takes the instance and the new value; returns nothing.

---

## 8. Common mistakes
### Mistake 1: Setting `obj.attr` inside `__set__` using the same name
It recurses; use a private name.

---

## 10. Related concepts
- __get__()
- __delete__()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
