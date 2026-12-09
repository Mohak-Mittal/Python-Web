---
title: "round()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`round(x, ndigits=None)` rounds a number; ties go to the nearest even number ("banker's rounding").**

```python
print(round(2.5), round(3.5), round(-0.5), round(2.675, 2))
print(round(1234, -2), round(7.1))
```

```text
2 4 0 2.67
1200 7
```

---

## 2. Why does it exist?
`round(2.5)` is `2`, not `3`, which avoids a statistical bias. Floating-point storage also explains `round(2.675, 2) == 2.67`.

---

## 6. Parameters and return values
### Parameters and returns
- `x`, `ndigits`.
- Returns an `int` if `ndigits` is omitted, otherwise the same type as `x`.
> ⚠️ **Watch out:** use `decimal` with `ROUND_HALF_UP` for school-style rounding.

---

## 8. Common mistakes
### Mistake 1: Expecting 2.5 to become 3
It becomes 2.

---

## 10. Related concepts
- int()
- float()
- divmod()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
