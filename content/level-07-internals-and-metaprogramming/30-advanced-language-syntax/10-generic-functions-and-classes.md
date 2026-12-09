---
title: "Generic Functions and Classes"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Generic functions and classes work with many types while telling type checkers how input and output types relate.**

```python
class Stack[T]:
    def __init__(self) -> None:
        self._items: list[T] = []
    def push(self, x: T) -> None:
        self._items.append(x)
    def pop(self) -> T:
        return self._items.pop()

s = Stack[int]()
s.push(1); s.push(2)
print(s.pop())
```

```text
2
```

---

## 2. Why does it exist?
A `Stack[int]` promises that pushes and pops use ints, so mistakes are caught before running. Think of it as a labelled box.

---

## 4. How does it work?
At runtime generics are not enforced: `Stack[int]()` behaves like `Stack()`. Subscripting with `[int]` simply gives a hint. Before 3.12 you wrote `T = TypeVar("T")` and `class Stack(Generic[T])`.
> 🧠 **Remember:** generics are for checkers; Python does not check them at runtime.

---

## 8. Common mistakes
### Mistake 1: Expecting a runtime TypeError
`Stack[int]().push("x")` runs fine.

---

## 10. Related concepts
- Type Parameter Syntax
- Type Aliases Using type

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
