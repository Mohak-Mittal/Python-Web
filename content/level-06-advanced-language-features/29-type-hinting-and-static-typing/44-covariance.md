---
title: "Covariance"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Covariance means a container of a subtype can be used where a container of the supertype is expected, safe for read-only types.**

```python
from collections.abc import Sequence

class Animal: ...
class Dog(Animal): ...

def count(xs: Sequence[Animal]) -> int:
    return len(xs)

dogs: list[Dog] = [Dog(), Dog()]
print(count(dogs))
```

```text
2
```

---

## 2. Why does it exist?
A bag you only read from can safely be "a bag of dogs, used as a bag of animals". Reading a `Dog` where an `Animal` is expected is fine.

---

## 4. How does it work?
Covariant types: `Sequence`, `Iterable`, `Mapping` (values), `tuple`, `frozenset`. Declare your own with `TypeVar("T_co", covariant=True)`, which may appear only in outputs.
> ⚠️ **Watch out:** a covariant type parameter cannot be used as a method argument type in your class.

---

## 8. Common mistakes
### Mistake 1: Making a mutable class covariant
Allowing writes would let cats into a dog list.

---

## 10. Related concepts
- Variance
- Contravariance
- Sequence

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
