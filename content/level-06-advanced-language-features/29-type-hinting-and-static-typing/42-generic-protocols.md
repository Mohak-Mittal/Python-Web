---
title: "Generic Protocols"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A generic protocol is a `Protocol` with type parameters, describing structure for any element type.**

```python
from typing import Protocol, TypeVar

T_co = TypeVar("T_co", covariant=True)

class Source(Protocol[T_co]):
    def get(self) -> T_co: ...

class Numbers:
    def get(self) -> int: return 7

def read(s: Source[int]) -> int:
    return s.get()

print(read(Numbers()))
```

```text
7
```

---

## 2. Why does it exist?
It combines duck typing with element types: any class with `get()` returning an `int` satisfies `Source[int]`, with no inheritance.

---

## 4. How does it work?
Python 3.12: `class Source[T](Protocol): ...` with variance inferred automatically. Type checkers infer which methods use `T` for input or output and want a matching variance in older style.
> 💡 **Tip:** a type used only in return types should be covariant (`_co`); only in parameters, contravariant.

---

## 8. Common mistakes
### Mistake 1: Using an invariant TypeVar for a read-only protocol
The checker will warn about the wrong variance.

---

## 10. Related concepts
- Protocol
- Variance
- Generic Classes

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
