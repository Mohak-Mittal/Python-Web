---
title: "fractions"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`fractions.Fraction` stores exact rational numbers as numerator and denominator.**

```python
from fractions import Fraction
a = Fraction(1, 3) + Fraction(1, 6)
print(a, float(a), Fraction("0.25"), Fraction(0.5))
print(Fraction(3, 4) * 2, Fraction(10, 4))
```

```text
1/2 0.5 1/4 1/2
3/2 5/2
```

---

## 2. Why does it exist?
Great when you need exact arithmetic without rounding, like recipes, ratios or probabilities.

---

## 4. How does it work?
It always reduces to lowest terms. `limit_denominator(100)` finds a nearby simple fraction, e.g. for approximating pi.
> 💡 **Tip:** `Fraction(0.1)` shows the float's true binary value; use a string for exactness.

---

## 8. Common mistakes
### Mistake 1: Creating from a float
Use `Fraction("0.1")`.

---

## 10. Related concepts
- decimal
- math
- numbers

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
