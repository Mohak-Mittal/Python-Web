---
title: "get_args()"
type: python-function
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`typing.get_args(tp)` returns the type arguments of a generic hint as a tuple.**

```python
from typing import get_args

print(get_args(list[int]))
print(get_args(dict[str, int]))
print(get_args(int | str))
print(get_args(int))
```

```text
(<class 'int'>,)
(<class 'str'>, <class 'int'>)
(<class 'int'>, <class 'str'>)
()
```

---

## 2. Why does it exist?
It lets code discover what a container holds, for example to convert items to the right type.

---

## 4. How does it work?
It returns an empty tuple for non-generic types. For `Callable`, the first item is the list of parameter types.

---

## 6. Parameters and return values
### Parameters and returns
- `tp`: a type hint.
- Returns a tuple, possibly empty.
> 🧠 **Remember:** `get_origin` = the container, `get_args` = what is inside.

---

## 8. Common mistakes
### Mistake 1: Assuming an `Optional` has two args in a fixed order
Check for `type(None)` instead of position.

---

## 10. Related concepts
- get_origin()
- get_type_hints()
- Optional

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
