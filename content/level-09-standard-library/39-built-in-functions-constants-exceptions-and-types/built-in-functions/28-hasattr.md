---
title: "hasattr()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`hasattr(obj, name)` tells whether an object has an attribute of that name.**

```python
class P: x = 1
print(hasattr(P, "x"), hasattr(P, "y"), hasattr("a", "upper"))
```

```text
True False True
```

---

## 2. Why does it exist?
It tests for a capability before use ("duck typing"). It works by trying `getattr` and catching `AttributeError`.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`, `name` (str).
- Returns `bool`.
> 💡 **Tip:** prefer `try/except AttributeError` or `getattr(..., default)` to avoid a double lookup.

---

## 8. Common mistakes
### Mistake 1: Checking, then using, in racy code
The attribute may change in between.

---

## 10. Related concepts
- getattr()
- setattr()
- callable()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
