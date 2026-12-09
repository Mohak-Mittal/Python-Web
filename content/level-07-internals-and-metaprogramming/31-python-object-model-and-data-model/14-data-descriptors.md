---
title: "Data Descriptors"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**A data descriptor defines `__set__` or `__delete__` (usually with `__get__`) and takes priority over the instance dict.**

```python
class Positive:
    def __set_name__(self, owner, name): self.n = "_" + name
    def __get__(self, obj, owner): return getattr(obj, self.n)
    def __set__(self, obj, v):
        if v <= 0: raise ValueError("must be positive")
        setattr(obj, self.n, v)

class Item: qty = Positive()
i = Item(); i.qty = 3
print(i.qty)
try: i.qty = -1
except ValueError as e: print(e)
```

```text
3
must be positive
```

---

## 2. Why does it exist?
Because it wins over `obj.__dict__`, it can validate or control every write.

---

## 4. How does it work?
`property` is a data descriptor. `__set_name__` (3.6+) tells it the attribute name.

---

## 8. Common mistakes
### Mistake 1: Sharing state on the descriptor
Store values per instance, not on `self`.

---

## 10. Related concepts
- Non-Data Descriptors
- __set__()
- Properties as Descriptors

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
