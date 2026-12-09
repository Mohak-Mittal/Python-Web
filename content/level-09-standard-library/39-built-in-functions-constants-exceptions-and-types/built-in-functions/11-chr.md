---
title: "chr()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`chr(i)` returns the one-character string whose Unicode code point is `i`.**

```python
print(chr(65), chr(97), chr(8364), chr(128013))
print(ord(chr(8364)))
```

```text
A a € 🐍
8364
```

---

## 2. Why does it exist?
Build characters from numbers: alphabets, box drawing, emoji, simple ciphers.

---

## 6. Parameters and return values
### Parameters and returns
- `i`: int from 0 to 1,114,111 (`0x10FFFF`).
- Returns a one-character `str`.
> 🧠 **Remember:** `chr` and `ord` are inverses.

---

## 8. Common mistakes
### Mistake 1: Passing a negative or huge number
Raises `ValueError`.

---

## 10. Related concepts
- ord()
- str()
- ascii()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
