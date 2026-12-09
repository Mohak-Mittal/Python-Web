---
title: "Object Equality"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**Equality (`==`) asks whether two objects have the same value, as defined by their `__eq__` method.**

```python
class P:
    def __init__(self, x): self.x = x
    def __eq__(self, o): return isinstance(o, P) and self.x == o.x
    __hash__ = None

print(P(1) == P(1), P(1) is P(1), [1, 2] == [1, 2])
```

```text
True False True
```

---

## 2. Why does it exist?
Equal objects need not be the same object. Define `__eq__` so your classes compare meaningfully.

---

## 4. How does it work?
The default `__eq__` falls back to identity. If you define `__eq__` without `__hash__`, instances become unhashable; keep both consistent.

---

## 8. Common mistakes
### Mistake 1: Equal objects with different hashes
Breaks sets and dicts.

---

## 10. Related concepts
- is
- Object Identity
- Python Data Model

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
