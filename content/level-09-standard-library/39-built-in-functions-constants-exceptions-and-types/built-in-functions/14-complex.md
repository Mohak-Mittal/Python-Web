---
title: "complex()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`complex(real, imag)` creates a complex number.**

```python
z = complex(3, 4)
print(z, z.real, z.imag, abs(z), z.conjugate())
print(complex("1+2j"), (1 + 2j) * (3 - 1j))
```

```text
(3+4j) 3.0 4.0 5.0 (3-4j)
(1+2j) (5+5j)
```

---

## 2. Why does it exist?
Used in engineering, signal processing and geometry. The literal form is `3+4j`.

---

## 6. Parameters and return values
### Parameters and returns
- `real`, `imag`: numbers (default 0), or a string like `"1+2j"`.
- Returns a `complex`.
> ⚠️ **Watch out:** the string form can't have spaces around `+`.

---

## 8. Common mistakes
### Mistake 1: Comparing with `<`
Complex numbers can't be ordered.

---

## 10. Related concepts
- abs()
- float()
- pow()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
