---
title: "pow()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`pow(base, exp, mod=None)` raises a number to a power, optionally modulo another number.**

```python
print(pow(2, 10), pow(2, -1), pow(2, 0.5))
print(pow(3, 200, 7), 3 ** 200 % 7)
```

```text
1024 0.5 1.4142135623730951
2 2
```

---

## 2. Why does it exist?
Three-argument `pow` computes `base ** exp % mod` efficiently, even for huge numbers, which is key for cryptography.

---

## 6. Parameters and return values
### Parameters and returns
- `base`, `exp`, optional `mod`.
- Returns a number; with `mod`, all arguments must be integers.
> 💡 **Tip:** Python 3.8+ also supports `pow(a, -1, m)` for modular inverses.

---

## 8. Common mistakes
### Mistake 1: Using `**` with big modulus
`3 ** 10**6 % 7` builds a giant number first; use `pow(3, 10**6, 7)`.

---

## 10. Related concepts
- abs()
- divmod()
- round()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
