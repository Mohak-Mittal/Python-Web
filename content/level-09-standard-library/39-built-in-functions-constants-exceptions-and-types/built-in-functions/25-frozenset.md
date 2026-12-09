---
title: "frozenset()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`frozenset` is an immutable set: it can't change, so it can be a dict key or a set member.**

```python
fs = frozenset([1, 2, 2, 3])
print(fs, 2 in fs, fs | {4})
d = {frozenset({1, 2}): "pair"}
print(d[frozenset({2, 1})])
```

```text
frozenset({1, 2, 3}) True frozenset({1, 2, 3, 4})
pair
```

---

## 2. Why does it exist?
Use it when you need set operations on data that must stay fixed, or a set of sets.

---

## 6. Parameters and return values
### Parameters and returns
- `frozenset(iterable)` (default: empty).
- Returns an immutable set; supports union, intersection, difference.
> 🧠 **Remember:** like `tuple` is to `list`, `frozenset` is to `set`.

---

## 8. Common mistakes
### Mistake 1: Calling `.add()`
There is no `add`; build a new one.

---

## 10. Related concepts
- set()
- tuple()
- hash()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
