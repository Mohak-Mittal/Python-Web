---
title: "decimal"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`decimal.Decimal` stores exact decimal numbers, avoiding binary floating-point surprises.**

```python
from decimal import Decimal, getcontext, ROUND_HALF_UP
print(0.1 + 0.2, Decimal("0.1") + Decimal("0.2"))
print(Decimal("2.675").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
getcontext().prec = 5
print(Decimal(1) / Decimal(3))
```

```text
0.30000000000000004 0.3
2.68
0.33333
```

---

## 2. Why does it exist?
Use it for money and anywhere decimal digits must be exact. Create from strings, not floats (`Decimal(0.1)` copies the float error).

---

## 4. How does it work?
`quantize` rounds to a set number of places. `getcontext()` controls precision and rounding. It is slower than `float`.
> ⚠️ **Watch out:** `Decimal(0.1)` is not `Decimal("0.1")`.

---

## 8. Common mistakes
### Mistake 1: Building from floats
Pass strings or integers.

---

## 10. Related concepts
- fractions
- float()
- round()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
