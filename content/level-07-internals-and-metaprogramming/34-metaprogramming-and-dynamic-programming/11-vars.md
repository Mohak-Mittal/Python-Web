---
title: "vars()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`vars(obj)` returns the object's `__dict__`, the mapping of its writable attributes; with no argument it acts like `locals()`.**

```python
class P:
    def __init__(self):
        self.x = 1
        self.y = 2
p = P()
print(vars(p))
vars(p)["z"] = 3
print(p.z)
```

```text
{'x': 1, 'y': 2}
3
```

---

## 2. Why does it exist?
Great for quick object dumps, copying state or converting objects to dicts.

---

## 4. How does it work?
It raises `TypeError` for objects without `__dict__` (ints, objects using `__slots__`). For a class, `vars(Cls)` gives a mappingproxy that is read-only.
```python
try:
    vars(5)
except TypeError as e:
    print("TypeError")
print(type(vars(int)).__name__)
```

```text
TypeError
mappingproxy
```

---

## 8. Common mistakes
### Mistake 1: Expecting inherited attributes
`vars` shows only the object's own dict, not its class's.

---

## 10. Related concepts
- dir()
- getattr()
- Dynamic Attribute Creation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
