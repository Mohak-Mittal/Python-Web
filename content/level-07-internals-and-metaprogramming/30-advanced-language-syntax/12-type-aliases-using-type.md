---
title: "Type Aliases Using type"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**The `type` statement (3.12+) creates a lazily evaluated type alias, such as `type Pair = tuple[int, int]`.**

```python
type Pair = tuple[int, int]
type Tree[T] = T | list[Tree[T]]

print(Pair)
print(Pair.__value__)
print(type(Pair).__name__)
```

```text
Pair
tuple[int, int]
TypeAliasType
```

---

## 2. Why does it exist?
Aliases name complex types and can be recursive, since the right side is only evaluated when needed.

---

## 4. How does it work?
The result is a `TypeAliasType` with `__name__`, `__value__` and `__type_params__`. Aliases may be generic with their own parameters.

---

## 8. Common mistakes
### Mistake 1: Using `Pair(1, 2)` as a constructor
An alias is not a class; call `tuple` or build the value directly.

---

## 10. Related concepts
- Type Parameter Syntax
- Generic Functions and Classes

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
