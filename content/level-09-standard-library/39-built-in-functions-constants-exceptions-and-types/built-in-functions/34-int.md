---
title: "int()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`int(x)` converts a number or string to an integer; `int(text, base)` reads other bases.**

```python
print(int("42"), int(3.9), int(-3.9), int("ff", 16), int("101", 2))
try:
    int("4.5")
except ValueError:
    print("ValueError")
```

```text
42 3 -3 255 5
ValueError
```

---

## 2. Why does it exist?
`int()` truncates toward zero (it doesn't round). Python integers have no size limit.

---

## 6. Parameters and return values
### Parameters and returns
- `x`: number or string.
- `base`: 2 to 36 (or 0 for prefix detection) when `x` is a string.
- Returns an `int`.
> 💡 **Tip:** `int(float("4.5"))` is the way to parse decimal text.

---

## 8. Common mistakes
### Mistake 1: `int("4.5")`
Raises `ValueError`; convert via `float` first.

---

## 10. Related concepts
- float()
- round()
- bin()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
