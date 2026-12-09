---
title: "sum()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`sum(iterable, start=0)` adds up the items.**

```python
print(sum([1, 2, 3]), sum([0.1] * 3), sum(1], [2, []))
print(sum(n * n for n in range(4)), sum([], 10))
```

```text
6 0.30000000000000004 [1, 2]
14 10
```

---

## 2. Why does it exist?
Works on numbers. For floats, `math.fsum` is more accurate. Don't use it to join strings.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`, `start=0`.
- Returns the total (type depends on items).
> ⚠️ **Watch out:** `sum(["a", "b"])` fails; use `"".join(...)`.

---

## 8. Common mistakes
### Mistake 1: Summing strings
Raises `TypeError`.

---

## 10. Related concepts
- len()
- max()
- map()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
