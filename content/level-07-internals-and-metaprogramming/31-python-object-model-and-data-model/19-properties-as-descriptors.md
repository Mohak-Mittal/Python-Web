---
title: "Properties as Descriptors"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**`property` is a built-in data descriptor that routes attribute reads, writes and deletes to getter, setter and deleter functions.**

```python
class Temp:
    def __init__(self): self._c = 0
    @property
    def c(self): return self._c
    @c.setter
    def c(self, v):
        if v < -273: raise ValueError("too cold")
        self._c = v

t = Temp(); t.c = 20
print(t.c, type(Temp.c).__name__)
```

```text
20 property
```

---

## 2. Why does it exist?
It shows how descriptors power everyday features.

---

## 4. How does it work?
`Temp.c` is a `property` object living in the class; `t.c` triggers its `__get__`. Without a setter, assignment raises `AttributeError`.

---

## 8. Common mistakes
### Mistake 1: Setting `self.c` inside the setter
That recurses; use `self._c`.

---

## 10. Related concepts
- Data Descriptors
- Descriptor Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
