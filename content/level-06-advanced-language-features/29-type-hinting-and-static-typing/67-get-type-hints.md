---
title: "get_type_hints()"
type: python-function
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`typing.get_type_hints(obj)` returns an object's annotations with string and forward references resolved to real types.**

```python
from typing import get_type_hints

class Node:
    value: int
    nxt: "Node | None"

print(get_type_hints(Node))
```

```text
{'value': <class 'int'>, 'nxt': __main__.Node | None}
```

---

## 2. Why does it exist?
`__annotations__` may hold raw strings. `get_type_hints` evaluates them in the right namespace, so libraries can read real types.

---

## 4. How does it work?
Pass `include_extras=True` to keep `Annotated` metadata. It raises `NameError` if a name can't be resolved.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: a class, function or module.
- `globalns`, `localns`: optional namespaces.
- `include_extras`: keep `Annotated` details.
- Returns a `dict` of name to type.
> 🧠 **Remember:** use it instead of reading `__annotations__` directly.

---

## 8. Common mistakes
### Mistake 1: Reading `__annotations__` and expecting types
You may get strings.

---

## 10. Related concepts
- get_origin()
- get_args()
- Forward References

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
