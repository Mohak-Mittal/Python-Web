---
title: "__class_getitem__()"
type: python-method
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`__class_getitem__(cls, item)` makes `MyClass[item]` work, mainly so classes can be used as generic type hints.**

```python
class Box:
    def __class_getitem__(cls, item):
        return f"{cls.__name__} of {item.__name__}"

print(Box[int])
print(list[int], dict[str, int])
```

```text
Box of int
list[int] dict[str, int]
```

---

## 2. Why does it exist?
It allows subscripted types like `list[int]` (3.9+) without a metaclass.

---

## 4. How does it work?
It is an implicit classmethod, called when you index the class itself, not an instance. Returning `types.GenericAlias(cls, item)` gives standard behavior, as built-in containers do. `typing.Generic` provides a full version.
```python
import types
class Stack:
    def __class_getitem__(cls, item):
        return types.GenericAlias(cls, item)
print(Stack[int])
```

```text
__main__.Stack[int]
```

---

## 8. Common mistakes
### Mistake 1: Confusing it with `__getitem__`
`__getitem__` handles `obj[i]`; the class-level hook handles `Cls[i]`.

---

## 10. Related concepts
- Class Creation Hooks
- Metaclasses
- types Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
