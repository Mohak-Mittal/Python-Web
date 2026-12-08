---
title: "Contravariance"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Contravariance reverses the direction: a consumer of the supertype can be used where a consumer of the subtype is expected.**

```python
from collections.abc import Callable

class Animal: ...
class Dog(Animal): ...

def feed_animal(a: Animal) -> str: return "fed"

def train(feeder: Callable[[Dog], str]) -> str:
    return feeder(Dog())

print(train(feed_animal))
```

```text
fed
```

---

## 2. Why does it exist?
A function that handles any `Animal` can certainly handle a `Dog`, so it is safe where `Callable[[Dog], str]` is expected.

---

## 4. How does it work?
`Callable` is contravariant in its parameter types and covariant in its return type. Declare with `TypeVar("T_contra", contravariant=True)`, only for inputs.
> 🧠 **Remember:** the more general the accepted argument, the more substitutable the function.

---

## 8. Common mistakes
### Mistake 1: Expecting `Callable[[Animal], x]` to accept a `Dog`-only function
It cannot: that function can't handle every `Animal`.

---

## 10. Related concepts
- Variance
- Covariance
- Callable

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
