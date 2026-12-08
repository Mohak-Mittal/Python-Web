---
title: "Type"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`type[C]` hints a class itself (not an instance) that is `C` or a subclass of `C`.**

```python
class Animal:
    def sound(self) -> str: return "..."
class Dog(Animal):
    def sound(self) -> str: return "woof"

def make(cls: type[Animal]) -> Animal:
    return cls()

print(make(Dog).sound(), make(Animal).sound())
```

```text
woof ...
```

---

## 2. Why does it exist?
Factories and registries pass classes around; `type[Animal]` says "give me a class, I will instantiate it".

---

## 4. How does it work?
`type[Any]` accepts any class. `type[int | str]` accepts either class. `typing.Type[X]` is the old equivalent. Prefer `type[...]` (3.9+).
> 🧠 **Remember:** `Animal` hints an instance; `type[Animal]` hints the class.

---

## 8. Common mistakes
### Mistake 1: Passing an instance to `type[Animal]`
`make(Dog())` is wrong; pass `Dog`.

---

## 10. Related concepts
- TypeVar
- Generic Functions
- Self

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
