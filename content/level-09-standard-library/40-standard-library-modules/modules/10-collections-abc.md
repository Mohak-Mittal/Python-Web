---
title: "collections.abc"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`collections.abc` defines abstract base classes such as `Iterable`, `Sequence` and `Mapping` for checking and building containers.**

```python
from collections.abc import Iterable, Mapping, Sequence, Callable
print(isinstance([1], Sequence), isinstance({}, Mapping), isinstance("a", Iterable))
print(isinstance(len, Callable), isinstance({1}, Sequence))
```

```text
True True True
True False
```

---

## 2. Why does it exist?
Use them for type checks and hints ("any mapping") and to build custom containers by inheriting: provide a few methods and get the rest free.

---

## 4. How does it work?
Subclass `Sequence` and implement `__getitem__` and `__len__`; you get `__contains__`, `__iter__`, `index` and `count` automatically.
> 🧠 **Remember:** prefer `isinstance(x, Mapping)` over `isinstance(x, dict)`.

---

## 8. Common mistakes
### Mistake 1: Importing them from `collections`
That was removed in 3.10; import from `collections.abc`.

---

## 10. Related concepts
- collections
- Iterable
- Sequence

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
