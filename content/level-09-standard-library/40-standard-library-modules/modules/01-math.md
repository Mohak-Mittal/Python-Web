---
title: "math"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`math` provides fast floating-point math functions and constants.**

```python
import math
print(math.sqrt(16), math.pi, math.floor(-2.5), math.ceil(2.1))
print(math.gcd(12, 18), math.factorial(5), math.isclose(0.1 + 0.2, 0.3))
print(round(math.log(8, 2), 5), math.hypot(3, 4))
```

```text
4.0 3.141592653589793 -3 3
6 120 True
3.0 5.0
```

---

## 2. Why does it exist?
Use it for square roots, trig, logs, rounding, `gcd`, `comb` and `isclose`. It works on real numbers; for complex use `cmath`.

---

## 4. How does it work?
`math.inf`, `math.nan`, `math.isnan(x)`, `math.prod`, `math.comb(n, k)`, `math.perm`, `math.dist`. Domain errors raise `ValueError` (for example `math.sqrt(-1)`).
> 💡 **Tip:** compare floats with `math.isclose`, never `==`.

---

## 8. Common mistakes
### Mistake 1: `math.sqrt(-1)`
Raises `ValueError`; use `cmath`.

---

## 10. Related concepts
- cmath
- statistics
- decimal

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
