---
title: "Lazy Iteration"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**Lazy iteration produces each value only when asked, so big or endless sequences never need to sit in memory.**

```python
import sys
big_list = [n for n in range(100000)]
lazy = (n for n in range(100000))
print(sys.getsizeof(big_list) > sys.getsizeof(lazy))
print(next(lazy), next(lazy))
```

```text
True
0 1
```

---

## 2. Why does it exist?
Computing on demand saves memory and time, especially when you only need the first few results.

---

## 4. How does it work?
`range`, `map`, `filter`, `zip`, `enumerate`, generators and files are all lazy in Python 3.

```python
squares = map(lambda n: n * n, range(1, 1000000))
print(next(squares), next(squares))
print(type(squares).__name__)
```

```text
1 4
map
```
> 🎯 **Real world:** processing a 10 GB log file line by line works because file iteration is lazy.

---

## 8. Common mistakes
### Mistake 1: Wrapping a lazy object in `list()` too early
That forces everything into memory and removes the benefit.

---

## 10. Related concepts
- Generator Expressions
- Generator Memory Efficiency
- `itertools`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
