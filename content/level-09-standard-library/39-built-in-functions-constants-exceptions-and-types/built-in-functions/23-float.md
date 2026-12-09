---
title: "float()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`float(x)` converts a number or numeric string to a floating-point number.**

```python
print(float("3.5"), float(2), float("1e3"), float("inf"))
try:
    float("abc")
except ValueError as e:
    print("ValueError")
print(0.1 + 0.2)
```

```text
3.5 2.0 1000.0 inf
ValueError
0.30000000000000004
```

---

## 2. Why does it exist?
Floats are fast but approximate, because they're stored in binary. Use `decimal.Decimal` for money.

---

## 6. Parameters and return values
### Parameters and returns
- `x`: number or string (`"nan"`, `"inf"` allowed).
- Returns a `float`; raises `ValueError` on bad text.
> ⚠️ **Watch out:** `0.1 + 0.2 != 0.3` exactly.

---

## 8. Common mistakes
### Mistake 1: Comparing floats with `==`
Use `math.isclose`.

---

## 10. Related concepts
- int()
- round()
- complex()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
