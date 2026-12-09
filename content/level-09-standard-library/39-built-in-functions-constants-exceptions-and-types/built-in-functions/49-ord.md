---
title: "ord()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`ord(ch)` returns the Unicode code point of a single character.**

```python
print(ord("A"), ord("a"), ord("€"), ord("🐍"))
print(chr(ord("a") + 1))
```

```text
65 97 8364 128013
b
```

---

## 2. Why does it exist?
Useful for character arithmetic, alphabets and simple ciphers.

---

## 6. Parameters and return values
### Parameters and returns
- `ch`: a string of length 1.
- Returns an int.
> 🧠 **Remember:** `ord("A")` is 65, `ord("a")` is 97.

---

## 8. Common mistakes
### Mistake 1: Passing a longer string
`ord("ab")` raises `TypeError`.

---

## 10. Related concepts
- chr()
- ascii()
- str()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
