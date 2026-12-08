---
title: "Iterator Exhaustion"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**An iterator is exhausted once all its values have been consumed, and it then yields nothing more.**

```python
gen = (x for x in range(3))
print(list(gen))
print(list(gen))
```

```text
[0, 1, 2]
[]
```

---

## 2. Why does it exist?
It is the number-one surprise with generators and `map` objects: the second loop silently does nothing.

---

## 4. How does it work?
Exhaustion is permanent. Solutions: recreate the iterator, convert to a list (if it fits in memory), or use `itertools.tee`.

```python
from itertools import tee
a, b = tee(x * 2 for x in range(3))
print(list(a), list(b))
```

```text
[0, 2, 4] [0, 2, 4]
```
> ⚠️ **Watch out:** `if gen:` is always true for a generator, even an empty one.

---

## 8. Common mistakes
### Mistake 1: Checking `len()` then looping
`len(gen)` fails, and consuming it to count it empties it.

---

## 10. Related concepts
- Re-Iterable Objects
- `tee`
- Iterable versus Iterator

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
