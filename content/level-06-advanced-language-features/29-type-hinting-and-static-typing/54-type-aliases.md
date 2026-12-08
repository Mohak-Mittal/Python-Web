---
title: "Type Aliases"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A type alias gives a long or complex type a short, reusable name.**

```python
from typing import TypeAlias

Matrix: TypeAlias = list[list[float]]
Pair = tuple[int, int]   # implicit alias

def trace(m: Matrix) -> float:
    return sum(m[i][i] for i in range(len(m)))

print(trace(1.0, 2.0], [3.0, 4.0), Pair)
```

```text
5.0 tuple[int, int]
```

---

## 2. Why does it exist?
Aliases make signatures readable and give one place to change a type. An alias is the same type, not a new one (unlike `NewType`).

---

## 4. How does it work?
Before 3.12 use `X: TypeAlias = ...`. From 3.12 prefer the `type X = ...` statement.
> 💡 **Tip:** name aliases after the meaning (`UserRecord`), not the shape.

---

## 8. Common mistakes
### Mistake 1: Expecting an alias to be a distinct type
`Matrix` and `list[list[float]]` are interchangeable.

---

## 10. Related concepts
- type Statement
- NewType
- Recursive Type Aliases

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
