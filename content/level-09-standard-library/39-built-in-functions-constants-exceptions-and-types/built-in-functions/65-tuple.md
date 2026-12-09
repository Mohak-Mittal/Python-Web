---
title: "tuple()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`tuple(iterable)` builds an immutable sequence from any iterable.**

```python
print(tuple([1, 2, 3]), tuple("ab"), tuple())
t = (1, [2, 3])
t[1].append(4)
print(t, (5,), type((5)))
```

```text
(1, 2, 3) ('a', 'b') ()
(1, [2, 3, 4]) (5,) <class 'int'>
```

---

## 2. Why does it exist?
Tuples are fixed, hashable (if their items are) and a bit smaller than lists. A single-item tuple needs a trailing comma.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`: optional.
- Returns a `tuple`.
> ⚠️ **Watch out:** `(5)` is just the number 5; write `(5,)`.

---

## 8. Common mistakes
### Mistake 1: Thinking a tuple's contents can't change
Only the tuple's own slots are fixed; mutable items inside still mutate.

---

## 10. Related concepts
- list()
- set()
- frozenset()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
