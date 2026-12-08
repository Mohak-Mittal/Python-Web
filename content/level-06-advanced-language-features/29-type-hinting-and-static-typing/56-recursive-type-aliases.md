---
title: "Recursive Type Aliases"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A recursive type alias refers to itself, so it can describe nested structures such as JSON.**

```python
type Json = dict[str, Json] | list[Json] | str | int | float | bool | None

def depth(x: Json) -> int:
    if isinstance(x, dict):
        return 1 + max((depth(v) for v in x.values()), default=0)
    if isinstance(x, list):
        return 1 + max((depth(v) for v in x), default=0)
    return 0

print(depth({"a": [1, {"b": 2}]}))
```

```text
3
```

---

## 2. Why does it exist?
Trees, nested lists and JSON are self-similar, so their types are too. The `type` statement (3.12) makes the self-reference legal with no quotes.

---

## 4. How does it work?
On older versions you wrote the reference as a string, and checker support varied; modern checkers handle it well.
> 🧠 **Remember:** `type Json = ... | list[Json]` works because evaluation is lazy.

---

## 8. Common mistakes
### Mistake 1: Self-reference with plain assignment
`Json = list[Json]` raises `NameError`; use the `type` statement.

---

## 10. Related concepts
- type Statement
- Forward References
- Type Aliases

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
