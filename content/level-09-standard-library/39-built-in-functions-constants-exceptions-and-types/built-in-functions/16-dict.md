---
title: "dict()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`dict()` creates a dictionary of key-value pairs.**

```python
print(dict(a=1, b=2))
print(dict([("x", 1), ("y", 2)]))
print(dict(zip("ab", [1, 2])))
print(dict({"a": 1}, b=2))
```

```text
{'a': 1, 'b': 2}
{'x': 1, 'y': 2}
{'a': 1, 'b': 2}
{'a': 1, 'b': 2}
```

---

## 2. Why does it exist?
Use it to convert pairs into a mapping, or to copy a dict (shallowly).

---

## 6. Parameters and return values
### Parameters and returns
- `dict(mapping)`, `dict(iterable_of_pairs)`, `dict(**kwargs)`.
- Returns a new `dict` that keeps insertion order.
> 💡 **Tip:** `{}` is faster than `dict()` for an empty dict.

---

## 8. Common mistakes
### Mistake 1: Non-string keywords
`dict(1=2)` is a `SyntaxError`; use a pair list.

---

## 10. Related concepts
- list()
- zip()
- set()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
