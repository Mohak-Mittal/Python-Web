---
title: "setattr()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`setattr(obj, name, value)` sets an attribute by string name, the same as writing `obj.name = value`.**

```python
class Box: pass
b = Box()
setattr(b, "width", 5)
print(b.width)
setattr(b, "my key", 1)
print(getattr(b, "my key"))
```

```text
5
1
```

---

## 2. Why does it exist?
Handy when names come from variables, JSON keys or loops.

---

## 6. Parameters and return values
Returns `None`. Raises `AttributeError` if the object refuses (`__slots__`, built-ins, read-only properties).

---

## 4. How does it work?
It triggers descriptors and properties just like normal assignment. Names that are not valid identifiers also work with `setattr`, though only `getattr` can read them back.
```python
class T:
    @property
    def x(self): return 1
try:
    setattr(T(), "x", 2)
except AttributeError as e:
    print("blocked")
```

```text
blocked
```

---

## 8. Common mistakes
### Mistake 1: Building attributes from untrusted keys
A key like `__class__` can break objects; validate names.

---

## 10. Related concepts
- getattr()
- delattr()
- Dynamic Attribute Creation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
