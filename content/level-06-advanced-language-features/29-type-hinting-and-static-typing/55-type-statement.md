---
title: "type Statement"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**The `type` statement (3.12+) declares a type alias that is evaluated lazily and can refer to itself.**

```python
type Point = tuple[float, float]
type Pair[T] = tuple[T, T]

print(Point.__value__)
print(Pair.__type_params__)
print(type(Point).__name__)
```

```text
tuple[float, float]
(T,)
TypeAliasType
```

---

## 2. Why does it exist?
It is cleaner than `TypeAlias`, supports type parameters and forward references without quotes, and the right side is only evaluated when needed.

---

## 4. How does it work?
The result is a `TypeAliasType` object with `__name__`, `__value__` and `__type_params__`.
> 🐍 **Fun fact:** `type` is a "soft keyword", so you can still use `type` as a variable name elsewhere.

---

## 8. Common mistakes
### Mistake 1: Using it on Python 3.11 or older
It is a `SyntaxError` before 3.12; use `TypeAlias` there.

---

## 10. Related concepts
- Type Aliases
- Recursive Type Aliases
- Forward References

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
