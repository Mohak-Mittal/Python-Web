---
title: "delattr()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`delattr(obj, name)` removes an attribute by string name, equivalent to `del obj.name`.**

```python
class P:
    pass
p = P()
p.temp = 1
delattr(p, "temp")
print(hasattr(p, "temp"))
try:
    delattr(p, "temp")
except AttributeError as e:
    print("AttributeError")
```

```text
False
AttributeError
```

---

## 2. Why does it exist?
Used for cleanup, removing cached values, or undoing a `setattr`.

---

## 4. How does it work?
It deletes from the instance `__dict__` when present. If the name only exists on the class, deleting from the instance raises `AttributeError`; delete it from the class instead.
```python
class Q: shared = 1
q = Q()
try:
    delattr(q, "shared")
except AttributeError:
    print("not on instance")
delattr(Q, "shared")
print(hasattr(q, "shared"))
```

```text
not on instance
False
```

---

## 8. Common mistakes
### Mistake 1: Deleting a class attribute through the instance
It only works on the object that owns it.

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
