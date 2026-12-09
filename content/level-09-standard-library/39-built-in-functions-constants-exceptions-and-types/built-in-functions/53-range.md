---
title: "range()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`range(start, stop, step)` is a lazy sequence of integers that stops before `stop`.**

```python
print(list(range(5)), list(range(2, 10, 3)), list(range(5, 0, -2)))
r = range(1_000_000_000)
print(len(r), 999 in r, r[10])
```

```text
[0, 1, 2, 3, 4] [2, 5, 8] [5, 3, 1]
1000000000 True 10
```

---

## 2. Why does it exist?
It uses almost no memory because it stores only start, stop and step. It supports `len`, indexing, slicing and fast `in`.

---

## 6. Parameters and return values
### Parameters and returns
- `range(stop)`, `range(start, stop[, step])`.
- Returns a `range` object; `step=0` raises `ValueError`.
> 💡 **Tip:** `range(len(xs))` is rarely needed; use `enumerate`.

---

## 8. Common mistakes
### Mistake 1: Expecting `stop` to be included
`range(5)` ends at 4.

---

## 10. Related concepts
- enumerate()
- len()
- list()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
