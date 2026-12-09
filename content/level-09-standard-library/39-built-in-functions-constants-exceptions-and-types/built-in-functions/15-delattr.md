---
title: "delattr()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`delattr(obj, name)` deletes an attribute by its string name.**

```python
class P: pass
p = P(); p.x = 1
delattr(p, "x")
print(hasattr(p, "x"))
try:
    delattr(p, "x")
except AttributeError as e:
    print("AttributeError")
```

```text
False
AttributeError
```

---

## 2. Why does it exist?
It is `del obj.name` for names stored in a variable, useful in dynamic code.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: any object.
- `name`: attribute name as a string.
- Returns `None`; raises `AttributeError` if missing.
> 🧠 **Remember:** the trio `getattr`, `setattr`, `delattr`.

---

## 8. Common mistakes
### Mistake 1: Deleting a missing attribute
Check `hasattr` first.

---

## 10. Related concepts
- getattr()
- setattr()
- hasattr()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
