---
title: "Structural Typing"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Structural typing accepts any object that has the right shape (methods and attributes), whatever class it comes from.**

```python
from typing import Protocol

class Quacks(Protocol):
    def quack(self) -> str: ...

class Duck:
    def quack(self) -> str: return "Quack"

class Robot:
    def quack(self) -> str: return "Beep-quack"

def listen(x: Quacks) -> None:
    print(x.quack())

listen(Duck()); listen(Robot())
```

```text
Quack
Beep-quack
```

---

## 2. Why does it exist?
It is "duck typing, but checked": if it walks and quacks like the protocol says, the checker is happy, with no inheritance needed. Great for plug-in style code and third-party classes you can't edit.

---

## 4. How does it work?
Python's `Protocol` classes are the tool for it. `Duck` and `Robot` never mention `Quacks`; the checker compares their members to the protocol.
> 💡 **Tip:** ask "what does this function actually need?" and describe only that as a protocol.

---

## 8. Common mistakes
### Mistake 1: Making everyone inherit a base class
If you only need one method, a protocol keeps classes decoupled.

---

## 10. Related concepts
- Nominal Typing
- Protocol
- runtime_checkable

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
