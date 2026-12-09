---
title: "Built-in Types"
type: python-concept
level: 9
topic: 39
tags: []
---

## 1. What is it?
**Built-in types are the core data types always available: numbers, strings, bytes, sequences, mappings, sets, `bool`, `NoneType` and more.**

```python
for v in (1, 1.5, 1j, "s", b"b", [1], (1,), {1}, {1: 2}, True, None):
    print(type(v).__name__, end=" ")
```

```text
int float complex str bytes list tuple set dict bool NoneType
```

---

## 2. Why does it exist?
Almost everything you do is built from them. Knowing which are mutable (list, dict, set, bytearray) and which are immutable (int, str, tuple, frozenset, bytes) prevents many bugs.

---

## 4. How does it work?
They split into numeric (`int`, `float`, `complex`), sequence (`list`, `tuple`, `range`, `str`), mapping (`dict`), set (`set`, `frozenset`) and binary (`bytes`, `bytearray`, `memoryview`).
> 🧠 **Remember:** mutable types can't be dict keys or set members.

---

## 8. Common mistakes
### Mistake 1: Using a list as a dict key
It raises `TypeError: unhashable type`.

---

## 10. Related concepts
- Built-in Constants
- type()
- isinstance()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
