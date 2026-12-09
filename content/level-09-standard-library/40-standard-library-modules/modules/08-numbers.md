---
title: "numbers"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The `numbers` module defines the abstract number types: `Number`, `Complex`, `Real`, `Rational`, `Integral`.**

```python
import numbers
from fractions import Fraction
print(isinstance(5, numbers.Integral), isinstance(2.5, numbers.Real), isinstance(Fraction(1, 2), numbers.Rational))
print(isinstance(True, numbers.Integral), isinstance("5", numbers.Number))
```

```text
True True True
True False
```

---

## 2. Why does it exist?
Use it to accept "any kind of number" in a function: `isinstance(x, numbers.Real)` covers `int`, `float`, `Fraction`, but not `complex`.

---

## 4. How does it work?
It forms a tower: `Integral` is a `Rational`, which is a `Real`, which is a `Complex`, which is a `Number`. `Decimal` is registered only as `Number`.
> 🧠 **Remember:** `bool` counts as `Integral`.

---

## 8. Common mistakes
### Mistake 1: Expecting `Decimal` to be `Real`
It isn't.

---

## 10. Related concepts
- math
- decimal
- fractions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
