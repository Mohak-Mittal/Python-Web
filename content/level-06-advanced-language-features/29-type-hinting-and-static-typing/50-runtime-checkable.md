---
title: "runtime_checkable"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`@runtime_checkable` lets `isinstance()` and `issubclass()` work with a Protocol by checking that the required members exist.**

```python
from typing import Protocol, runtime_checkable

@runtime_checkable
class Closeable(Protocol):
    def close(self) -> None: ...

class File:
    def close(self) -> None: ...

print(isinstance(File(), Closeable), isinstance(3, Closeable))
```

```text
True False
```

---

## 2. Why does it exist?
Plain protocols are only for static checkers. Add this decorator when you need a runtime "does it have these methods?" test.

---

## 4. How does it work?
The check only looks that the names exist; it does not verify signatures or types. Use it sparingly.
> ⚠️ **Watch out:** a passing `isinstance` does not prove the method signatures match.

---

## 8. Common mistakes
### Mistake 1: Trusting it like a type check
Only attribute presence is tested.

---

## 10. Related concepts
- Protocol
- Runtime Type Checking
- Structural Typing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
