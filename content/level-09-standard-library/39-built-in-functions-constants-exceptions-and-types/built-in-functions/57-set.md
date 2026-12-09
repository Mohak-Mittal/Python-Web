---
title: "set()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`set(iterable)` builds an unordered collection of unique items.**

```python
s = set([3, 1, 2, 3, 1])
print(sorted(s), 2 in s, len(s))
print({1, 2} | {2, 3}, {1, 2} & {2, 3}, {1, 2} - {2, 3})
print(set())
```

```text
[1, 2, 3] True 3
{1, 2, 3} {2} {1}
set()
```

---

## 2. Why does it exist?
Use it to remove duplicates, test membership quickly (`in` is O(1) on average), and do math on groups.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`: optional; items must be hashable.
- Returns a mutable `set`.
> ⚠️ **Watch out:** `{}` is an empty dict; an empty set is `set()`.

---

## 8. Common mistakes
### Mistake 1: Relying on order
Sets are unordered; use `sorted(s)`.

---

## 10. Related concepts
- frozenset()
- list()
- dict()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
