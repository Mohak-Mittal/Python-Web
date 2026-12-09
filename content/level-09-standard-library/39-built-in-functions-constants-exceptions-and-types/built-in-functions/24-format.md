---
title: "format()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`format(value, spec)` converts a value to a string using a format specification.**

```python
print(format(3.14159, ".2f"), format(255, "x"), format(255, "08b"))
print(format(1234567, ","), format(0.25, "%"), format("hi", ">6"))
```

```text
3.14 ff 11111111
1,234,567 25.000000%     hi
```

---

## 2. Why does it exist?
It is the engine behind f-strings (`f"{x:.2f}"`) and `str.format`. Use it to control width, alignment, padding and precision.

---

## 6. Parameters and return values
### Parameters and returns
- `value`: any object (uses its `__format__`).
- `spec`: format-spec string such as `">8.2f"`.
- Returns a `str`.
> 💡 **Tip:** `[[fill]align][sign][#][0][width][,][.precision][type]` is the layout of a spec.

---

## 8. Common mistakes
### Mistake 1: A mismatched type code
`format("a", "d")` raises `ValueError`.

---

## 10. Related concepts
- str()
- repr()
- print()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
