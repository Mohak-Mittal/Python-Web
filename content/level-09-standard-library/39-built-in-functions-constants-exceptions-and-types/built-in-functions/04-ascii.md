---
title: "ascii()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`ascii(obj)` returns a `repr()` string that escapes all non-ASCII characters.**

```python
print(ascii("café"))
print(ascii(["naïve", 1]))
print(repr("café"))
```

```text
'caf\xe9'
['na\xefve', 1]
'café'
```

---

## 2. Why does it exist?
Useful for logging or sending text through channels that only handle ASCII.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: any object.
- Returns a `str` containing only ASCII characters.
> 🧠 **Remember:** like `repr`, but with `\xe9`-style escapes.

---

## 8. Common mistakes
### Mistake 1: Expecting plain text
The result has quotes and escapes.

---

## 10. Related concepts
- repr()
- str()
- ord()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
