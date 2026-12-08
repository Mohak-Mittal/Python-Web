---
title: "Final"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Final` tells a type checker that a name must not be reassigned (or a method overridden, with `@final`).**

```python
from typing import Final

MAX: Final = 10
print(MAX)
MAX = 11   # checker error; Python allows it
print(MAX)
```

```text
10
11
```

---

## 2. Why does it exist?
It documents constants and guards them: Python has no real constants, so only the checker enforces it.

---

## 4. How does it work?
`Final` variables need a value at the definition (or in `__init__` for attributes). `@final` on a class or method forbids subclassing or overriding.
```python
from typing import final
@final
class Leaf: pass
class Sub(Leaf): pass   # checker error; runs fine
print(Sub.__mro__[1].__name__)
```

```text
Leaf
```

---

## 8. Common mistakes
### Mistake 1: Expecting a runtime error
Reassigning a `Final` name works at runtime.

---

## 10. Related concepts
- ClassVar
- Literal
- Type Hinting

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
