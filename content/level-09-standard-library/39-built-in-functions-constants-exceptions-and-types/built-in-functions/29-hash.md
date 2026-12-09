---
title: "hash()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`hash(obj)` returns an integer fingerprint used by dicts and sets to find objects quickly.**

```python
print(hash(1) == hash(1.0), hash("a") == hash("a"))
try:
    hash([1])
except TypeError as e:
    print("unhashable")
print(hash((1, 2)) == hash((1, 2)))
```

```text
True True
unhashable
True
```

---

## 2. Why does it exist?
Equal objects must have equal hashes. Only immutable objects should be hashable.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: a hashable object.
- Returns an int; `TypeError` for lists, dicts and sets.
> ⚠️ **Watch out:** string hashes change between runs (hash randomisation), so never store them.

---

## 8. Common mistakes
### Mistake 1: Defining `__eq__` without `__hash__`
The class becomes unhashable.

---

## 10. Related concepts
- id()
- frozenset()
- dict()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
