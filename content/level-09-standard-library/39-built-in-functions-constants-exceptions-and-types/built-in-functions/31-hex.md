---
title: "hex()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`hex(n)` converts an integer to a lowercase hexadecimal string starting with `0x`.**

```python
print(hex(255), hex(-26), hex(0))
print(format(255, "02X"), int("ff", 16))
```

```text
0xff -0x1a 0x0
FF 255
```

---

## 2. Why does it exist?
Used for colors, memory addresses, bytes and bit masks.

---

## 6. Parameters and return values
### Parameters and returns
- `n`: an int.
- Returns a string like `'0xff'`.
> 💡 **Tip:** `f"{n:#06x}"` pads to a fixed width.

---

## 8. Common mistakes
### Mistake 1: Forgetting the `0x` prefix when parsing
`int("0xff", 16)` works; `int("0xff")` doesn't (use base 0).

---

## 10. Related concepts
- bin()
- oct()
- int()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
