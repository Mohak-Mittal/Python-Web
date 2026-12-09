---
title: "itertools"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`itertools` offers fast, memory-efficient building blocks for looping: `chain`, `product`, `permutations`, `groupby` and more.**

```python
import itertools as it
print(list(it.chain([1, 2], "ab")), list(it.islice(it.count(10), 3)))
print(list(it.product("ab", [1, 2])), list(it.permutations([1, 2, 3], 2))[:3])
print(list(it.combinations("abc", 2)), list(it.accumulate([1, 2, 3, 4])))
print([(k, len(list(g))) for k, g in it.groupby("aabbbc")])
```

```text
[1, 2, 'a', 'b'] [10, 11, 12]
[('a', 1), ('a', 2), ('b', 1), ('b', 2)] [(1, 2), (1, 3), (2, 1)]
[('a', 'b'), ('a', 'c'), ('b', 'c')] [1, 3, 6, 10]
[('a', 2), ('b', 3), ('c', 1)]
```

---

## 2. Why does it exist?
All return lazy iterators, so they work on huge or infinite streams. `groupby` needs sorted input to group everything.

---

## 4. How does it work?
Also `cycle`, `repeat`, `zip_longest`, `starmap`, `takewhile`, `dropwhile`, `batched` (3.12+) and `pairwise` (3.10+).
> ⚠️ **Watch out:** `groupby` groups only neighbouring equal keys.

---

## 8. Common mistakes
### Mistake 1: Forgetting to sort before `groupby`
You'll get repeated groups.

---

## 10. Related concepts
- functools
- operator
- Iterators and Iterables

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
