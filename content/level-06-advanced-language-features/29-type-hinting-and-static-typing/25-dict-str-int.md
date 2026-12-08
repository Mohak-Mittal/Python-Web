---
title: "dict[str, int]"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`dict[str, int]` is a hint for a dictionary with `str` keys and `int` values.**

```python
scores: dict[str, int] = {"ada": 1, "bob": 2}

def best(d: dict[str, int]) -> str:
    return max(d, key=d.get)

print(best(scores))
print(dict[str, int].__args__)
```

```text
bob
(<class 'str'>, <class 'int'>)
```

---

## 2. Why does it exist?
Both key and value types are known, so `d["x"] + 1` is checked and wrong key types are flagged.

---

## 4. How does it work?
For fixed named fields use `TypedDict`; use `dict[str, Any]` for loose JSON-like data. If you only read, `Mapping[str, int]` is more flexible. Like `list`, `dict` is invariant in its value type.
> 💡 **Tip:** use `dict[str, int | str]` for mixed values instead of bare `dict`.

---

## 8. Common mistakes
### Mistake 1: Writing `dict[str: int]`
Use a comma: `dict[str, int]`.

---

## 10. Related concepts
- Mapping
- TypedDict
- list[int]

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
