---
title: "bin()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`bin(n)` converts an integer to a binary string starting with `0b`.**

```python
print(bin(10), bin(-5), bin(0))
print(format(10, "08b"), int("1010", 2))
```

```text
0b1010 -0b101 0b0
00001010 10
```

---

## 2. Why does it exist?
Handy for seeing bits. For padding or no prefix, use `format(n, "08b")` or an f-string.

---

## 6. Parameters and return values
### Parameters and returns
- `n`: an int (or object with `__index__`).
- Returns a string like `'0b1010'`.
> 💡 **Tip:** `int(text, 2)` goes back.

---

## 8. Common mistakes
### Mistake 1: Using it on floats
`bin(2.5)` raises `TypeError`.

---

## 10. Related concepts
- oct()
- hex()
- int()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
