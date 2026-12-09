---
title: "getattr()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`getattr(obj, name, default)` reads an attribute by its string name.**

```python
class P: x = 5
print(getattr(P, "x"), getattr(P, "y", "missing"))
print(getattr("abc", "upper")())
```

```text
5 missing
ABC
```

---

## 2. Why does it exist?
Great for dynamic dispatch: pick a method from a string like `"on_" + event`.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`, `name` (str), optional `default`.
- Returns the value, or `default` if absent; with no default a missing name raises `AttributeError`.
> 💡 **Tip:** `getattr(obj, name, None)` avoids a try/except.

---

## 8. Common mistakes
### Mistake 1: Omitting the default for optional attributes
It raises `AttributeError`.

---

## 10. Related concepts
- setattr()
- hasattr()
- delattr()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
