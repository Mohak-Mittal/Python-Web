---
title: "Required"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Required[T]` (3.11+) marks a `TypedDict` key as mandatory, useful inside a `total=False` dictionary.**

```python
from typing import TypedDict, Required

class Movie(TypedDict, total=False):
    title: Required[str]
    year: int

print(Movie.__required_keys__, Movie.__optional_keys__)
```

```text
frozenset({'title'}) frozenset({'year'})
```

---

## 2. Why does it exist?
With `total=False` all keys are optional by default; `Required` carves out the exceptions.

---

## 4. How does it work?
It only works inside `TypedDict` bodies. At runtime a `TypedDict` is a plain `dict`; the sets above are metadata for tools.
```python
m = {"year": 1999}   # a checker would flag the missing title
print(m)
```

```text
{'year': 1999}
```

---

## 8. Common mistakes
### Mistake 1: Using `Required` outside a `TypedDict`
It has no meaning in other places.

---

## 10. Related concepts
- NotRequired
- TypedDict
- Annotated

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
