---
title: "Dynamic Attribute Creation"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Dynamic attribute creation adds attributes to objects or classes at run time, using assignment, `setattr()` or `__dict__`.**

```python
class Config: pass
c = Config()
for key, val in {"host": "local", "port": 80}.items():
    setattr(c, key, val)
print(c.host, c.port)
Config.debug = True
print(c.debug)
```

```text
local 80
True
```

---

## 2. Why does it exist?
Useful for loading settings or building objects from dictionaries when names are not known in advance.

---

## 4. How does it work?
Attributes added to an instance live in its `__dict__`; added to a class, all instances see them. Classes with `__slots__` refuse new attributes, and built-in types like `int` or `list` cannot be modified.
```python
try:
    (5).foo = 1
except AttributeError as e:
    print(type(e).__name__)
```

```text
AttributeError
```

---

## 8. Common mistakes
### Mistake 1: Typos in dynamic names
`setattr(obj, "colour", 1)` silently creates a new attribute rather than updating `color`.

---

## 10. Related concepts
- setattr()
- getattr()
- vars()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
