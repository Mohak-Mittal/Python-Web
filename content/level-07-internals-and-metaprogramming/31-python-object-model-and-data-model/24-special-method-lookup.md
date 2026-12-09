---
title: "Special Method Lookup"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**Implicit operations like `len(x)` or `a + b` look up special methods on the type, not on the instance.**

```python
class C:
    def __len__(self): return 1
c = C()
c.__len__ = lambda: 99
print(len(c), c.__len__())
```

```text
1 99
```

---

## 2. Why does it exist?
This makes operators fast and predictable, and prevents instances from changing how built-in syntax works.

---

## 4. How does it work?
Explicit calls like `c.__len__()` use normal attribute lookup, so they see the instance override. `len(c)` goes straight to `type(c).__len__`.

---

## 8. Common mistakes
### Mistake 1: Patching a dunder on an instance
`len`, `+`, `str` ignore it; patch the class.

---

## 10. Related concepts
- Python Data Model
- Method Binding

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
