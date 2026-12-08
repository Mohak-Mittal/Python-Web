---
title: "Generic Classes"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A generic class takes type parameters, such as `Box[int]`, so one class can hold different types safely.**

```python
from typing import Generic, TypeVar

T = TypeVar("T")

class Box(Generic[T]):
    def __init__(self, item: T):
        self.item = item
    def get(self) -> T:
        return self.item

b = Box(5)
print(b.get(), Box[str]("x").get())
```

```text
5 x
```

---

## 2. Why does it exist?
Containers, stacks and caches work for any element type; generics let a checker know the element type (`Box[int].get()` is `int`).

---

## 4. How does it work?
Python 3.12 shortcut: `class Box[T]:`. The parameters are erased at runtime; `Box[int](1)` is just a `Box`.
```python
class Stack[T]:
    def __init__(self) -> None:
        self.items: list[T] = []
    def push(self, x: T) -> None: self.items.append(x)
    def pop(self) -> T: return self.items.pop()
s = Stack[int]()
s.push(1)
print(s.pop(), type(s).__name__)
```

```text
1 Stack
```

---

## 8. Common mistakes
### Mistake 1: Expecting `Box[int]("a")` to fail
Only a checker complains.

---

## 10. Related concepts
- TypeVar
- Generic Functions
- Variance

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
