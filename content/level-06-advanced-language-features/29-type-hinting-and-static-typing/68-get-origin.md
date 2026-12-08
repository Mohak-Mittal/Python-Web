---
title: "get_origin()"
type: python-function
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`typing.get_origin(tp)` returns the unsubscripted base of a generic type, such as `list` for `list[int]`.**

```python
from typing import get_origin, Optional

print(get_origin(list[int]))
print(get_origin(dict[str, int]))
print(get_origin(Optional[int]))
print(get_origin(int))
```

```text
<class 'list'>
<class 'dict'>
typing.Union
None
```

---

## 2. Why does it exist?
Libraries that build validators or serializers inspect hints at runtime. `get_origin` and `get_args` take them apart safely.

---

## 4. How does it work?
It returns `None` for non-generic types. `Optional[int]` and `int | None` have the origin `Union` (or `types.UnionType` for the pipe form).

---

## 6. Parameters and return values
### Parameters and returns
- `tp`: a type hint.
- Returns the origin or `None`.
> 💡 **Tip:** use it together with `get_args()`.

---

## 8. Common mistakes
### Mistake 1: Using `tp.__origin__` directly
It is private-ish and missing on plain types.

---

## 10. Related concepts
- get_args()
- get_type_hints()
- Union

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
