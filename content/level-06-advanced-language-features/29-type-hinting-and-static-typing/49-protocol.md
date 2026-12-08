---
title: "Protocol"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A Protocol is a class that describes a required set of methods and attributes, so any matching class counts as that type.**

```python
from typing import Protocol

class SupportsArea(Protocol):
    def area(self) -> float: ...

class Square:
    def __init__(self, s: float): self.s = s
    def area(self) -> float: return self.s ** 2

def total(shapes: list[SupportsArea]) -> float:
    return sum(s.area() for s in shapes)

print(total([Square(2), Square(3)]))
```

```text
13
```

---

## 2. Why does it exist?
Protocols let you type "anything with an `area()` method" without a shared base class. They give you flexible, testable interfaces.

---

## 4. How does it work?
Define one by subclassing `Protocol`, with method bodies written as `...`. Protocols can also declare attributes (`name: str`). Concrete classes may inherit from a protocol explicitly too.
> 🐍 **Fun fact:** protocols arrived in Python 3.8 (PEP 544).

---

## 7. My practical examples
### Example 2: Practice
Write a `SupportsClose` protocol with a `close()` method and a function that closes a list of such objects.

---

## 8. Common mistakes
### Mistake 1: Using isinstance with a plain Protocol
It raises `TypeError` unless the protocol is decorated with `@runtime_checkable`.

---

## 10. Related concepts
- Structural Typing
- runtime_checkable
- Callable

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
