---
title: "NamedTuple"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`typing.NamedTuple` creates a tuple subclass with named, typed fields using class syntax.**

```python
from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float = 0.0

p = Point(1.5)
print(p, p.x, p[1])
x, y = p
print(x + y)
```

```text
Point(x=1.5, y=0.0) 1.5 0.0
1.5
```

---

## 2. Why does it exist?
You get readable field names plus tuple behavior: immutable, unpackable, hashable and light on memory.

---

## 4. How does it work?
Fields may have defaults. You can add methods. Use `p._replace(x=9)` to make a modified copy and `p._asdict()` for a dict.
> 🧠 **Remember:** immutable like a tuple; a `dataclass` is the mutable choice.

---

## 8. Common mistakes
### Mistake 1: Assigning to a field
`p.x = 3` raises `AttributeError`.

---

## 10. Related concepts
- TypedDict
- tuple
- Annotated

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
