---
title: "Positional-Only Parameters"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Parameters before a `/` in a function signature can only be passed by position, never by keyword.**

```python
def power(base, exp, /):
    return base ** exp

print(power(2, 5))
try:
    power(base=2, exp=5)
except TypeError as e:
    print("TypeError:", type(e).__name__)
```

```text
32
TypeError: TypeError
```

---

## 2. Why does it exist?
It frees parameter names from being part of your public API, so you can rename them later, and it avoids name clashes with `**kwargs`. Added in Python 3.8.

---

## 4. How does it work?
Built-ins like `len(obj, /)` use it. Parameters after `/` may be positional or keyword.
```python
def f(a, b=2, /, c=3):
    return a, b, c
print(f(1, c=9))
```

```text
(1, 2, 9)
```

---

## 7. My practical examples
### Example 4: Practice
Write `clamp(x, lo, hi, /)` and confirm keyword calls fail.

---

## 8. Common mistakes
### Mistake 1: Placing `/` after keyword-only markers
`/` must come before `*` in the signature.

---

## 10. Related concepts
- Keyword-Only Parameters
- Function Annotations

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
