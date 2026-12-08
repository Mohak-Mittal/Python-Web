---
title: "@abstractmethod"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`@abstractmethod` marks a method that subclasses must override before the class can be instantiated.**

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Sq(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

try:
    Shape()
except TypeError as e:
    print("TypeError")
print(Sq(3).area())
```

```text
TypeError
9
```

---

## 2. Why does it exist?
It defines a contract: every subclass promises to implement the method.

---

## 4. How does it work?
The class must inherit from `ABC` (or use `metaclass=ABCMeta`) for the check to work. Abstract methods may still have a body callable via `super()`.

---

## 8. Common mistakes
### Mistake 1: Forgetting `ABC`
Without it the decorator does nothing and the class can be instantiated.

---

## 10. Related concepts
- Abstract base classes
- Inheritance
- Interfaces

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
