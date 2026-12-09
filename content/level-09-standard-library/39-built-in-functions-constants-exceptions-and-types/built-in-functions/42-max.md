---
title: "max()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`max(iterable)` or `max(a, b, ...)` returns the largest item.**

```python
print(max([3, 9, 2]), max(4, 8), max("pear", "apple"))
print(max(["bb", "a", "ccc"], key=len), max([], default=None))
```

```text
9 8 pear
ccc None
```

---

## 2. Why does it exist?
`key` picks what to compare by, and `default` avoids an error on empty input.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable` or several arguments; `key=`; `default=`.
- Returns the first maximal item.
> 🧠 **Remember:** empty input without `default` raises `ValueError`.

---

## 8. Common mistakes
### Mistake 1: Calling it on an empty list
Provide `default=`.

---

## 10. Related concepts
- min()
- sorted()
- sum()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
