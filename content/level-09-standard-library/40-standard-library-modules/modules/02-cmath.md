---
title: "cmath"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`cmath` is `math` for complex numbers.**

```python
import cmath
print(cmath.sqrt(-1), cmath.phase(1j), abs(3 + 4j))
r, phi = cmath.polar(1 + 1j)
print(round(r, 3), round(phi, 3), cmath.rect(1, 0))
```

```text
1j 1.5707963267948966 5.0
1.414 0.785 (1+0j)
```

---

## 2. Why does it exist?
Needed for square roots of negatives, polar coordinates and signal maths.

---

## 4. How does it work?
Functions include `sqrt`, `exp`, `log`, `sin`, `phase`, `polar` and `rect`. `cmath.pi` equals `math.pi`.
> 🧠 **Remember:** Python writes the imaginary unit as `j`.

---

## 8. Common mistakes
### Mistake 1: Using `math.sqrt` on a negative number
It raises `ValueError`.

---

## 10. Related concepts
- math
- complex()
- statistics

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
