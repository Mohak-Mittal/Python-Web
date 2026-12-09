---
title: "min()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`min(iterable)` or `min(a, b, ...)` returns the smallest item.**

```python
print(min([3, 9, 2]), min(4, 8), min("pear", "apple"))
print(min(["bb", "a", "ccc"], key=len), min([], default=0))
```

```text
2 4 apple
a 0
```

---

## 2. Why does it exist?
Same options as `max`: `key` chooses the comparison value, `default` covers empty input.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable` or several arguments; `key=`; `default=`.
- Returns the first minimal item.
> 🧠 **Remember:** ties return the first one found.

---

## 8. Common mistakes
### Mistake 1: Comparing mixed types
`min([1, "a"])` raises `TypeError`.

---

## 10. Related concepts
- max()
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
