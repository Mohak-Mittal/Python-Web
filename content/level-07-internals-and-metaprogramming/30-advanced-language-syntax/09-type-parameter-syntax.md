---
title: "Type Parameter Syntax"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Type parameter syntax (3.12+) declares generic type variables directly, as in `def f[T](x: T)` and `class Box[T]`.**

```python
def first[T](items: list[T]) -> T:
    return items[0]

class Box[T]:
    def __init__(self, v: T): self.v = v

print(first([7, 8]), Box("s").v)
print(first.__type_params__)
```

```text
7 s
(T,)
```

---

## 2. Why does it exist?
It removes the need to import and name `TypeVar` objects, and scopes the variable to the function or class that uses it.

---

## 4. How does it work?
Bounds and constraints use `[T: int]` and `[T: (int, str)]`; `*Ts` and `**P` declare variadic and param-spec variables. The names are scoped to the definition, not leaked.
```python
def biggest[T: (int, float)](a: T, b: T) -> T:
    return max(a, b)
print(biggest(2, 3.5))
```

```text
3.5
```

---

## 8. Common mistakes
### Mistake 1: Using it on Python 3.11 or older
It is a SyntaxError before 3.12.

---

## 10. Related concepts
- Generic Functions and Classes
- Type Parameter Defaults
- Type Aliases Using type

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
