---
title: "divmod()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`divmod(a, b)` returns the quotient and remainder as a tuple `(a // b, a % b)`.**

```python
print(divmod(17, 5), divmod(-17, 5), divmod(7.5, 2))
q, r = divmod(3725, 60)
print(q, "min", r, "sec")
```

```text
(3, 2) (-4, 3) (3.0, 1.5)
62 min 5 sec
```

---

## 2. Why does it exist?
Perfect for converting units (seconds to minutes and seconds) in one step.

---

## 6. Parameters and return values
### Parameters and returns
- `a`, `b`: numbers.
- Returns a tuple `(quotient, remainder)`; `b == 0` raises `ZeroDivisionError`.
> ⚠️ **Watch out:** with negative numbers the remainder takes the sign of the divisor.

---

## 8. Common mistakes
### Mistake 1: Dividing by zero
Raises `ZeroDivisionError`.

---

## 10. Related concepts
- pow()
- round()
- abs()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
