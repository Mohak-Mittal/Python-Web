---
title: "abs()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`abs(x)` returns the absolute value (distance from zero) of a number.**

```python
print(abs(-7), abs(3.5), abs(-2 + 0j), abs(3 + 4j))
```

```text
7 3.5 2.0 5.0
```

---

## 2. Why does it exist?
Use it for distances and differences where the sign doesn't matter, e.g. `abs(a - b) < tolerance`.

---

## 6. Parameters and return values
### Parameters and returns
- `x`: int, float, complex, or an object with `__abs__`.
- Returns the same numeric type (a float for complex input).
> 💡 **Tip:** use `math.isclose` for float comparisons.

---

## 8. Common mistakes
### Mistake 1: Using it on strings
`abs("5")` raises `TypeError`.

---

## 10. Related concepts
- pow()
- round()
- divmod()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
