---
title: "TypedDict"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A TypedDict describes a dictionary with a fixed set of string keys, each with its own value type.**

```python
from typing import TypedDict

class Movie(TypedDict):
    title: str
    year: int

m: Movie = {"title": "Alien", "year": 1979}
print(m["title"], type(m).__name__)
print(Movie.__annotations__)
```

```text
Alien dict
{'title': <class 'str'>, 'year': <class 'int'>}
```

---

## 2. Why does it exist?
Great for JSON-like data: a checker catches typos in keys and wrong value types, and it costs nothing at runtime since it's just a `dict`.

---

## 4. How does it work?
Keys are required by default; mark optional ones with `NotRequired[...]`, or use `total=False`. Nothing is enforced at runtime.
> 💡 **Tip:** use a `dataclass` when you want methods and validation; a `TypedDict` when the data already is a dict.

---

## 8. Common mistakes
### Mistake 1: Expecting runtime validation
`Movie(title=1)` still builds a dict.

---

## 10. Related concepts
- NotRequired
- Required
- NamedTuple

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
