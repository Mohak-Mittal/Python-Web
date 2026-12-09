---
title: "str()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`str(obj)` converts an object to its readable string form.**

```python
print(str(42), str(3.5), str([1, 2]), str(None))
print(str(b"hi", "utf-8"), str(True))
class P:
    def __str__(self): return "Pip"
print(P(), f"{P()}")
```

```text
42 3.5 [1, 2] None
hi True
Pip Pip
```

---

## 2. Why does it exist?
`print` and f-strings call it. Define `__str__` for friendly output; `__repr__` for debugging.

---

## 6. Parameters and return values
### Parameters and returns
- `str(obj)`; `str(bytes, encoding)` decodes bytes.
- Returns a `str`.
> ⚠️ **Watch out:** `str(b"hi")` is `"b'hi'"`, not `"hi"`; decode instead.

---

## 8. Common mistakes
### Mistake 1: `str(bytes_value)` to decode
Use `.decode()` or the encoding argument.

---

## 10. Related concepts
- repr()
- format()
- bytes()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
