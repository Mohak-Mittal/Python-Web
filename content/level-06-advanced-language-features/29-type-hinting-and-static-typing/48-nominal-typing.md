---
title: "Nominal Typing"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Nominal typing accepts a value only if its class is the named type or an explicit subclass of it.**

```python
class Animal: ...
class Dog(Animal): ...
class Robot: ...

print(issubclass(Dog, Animal), issubclass(Robot, Animal))
```

```text
True False
```

---

## 2. Why does it exist?
Most Python hints are nominal: `x: Animal` accepts `Animal` and subclasses. Names matter, and a look-alike class with the same methods is rejected unless it inherits.

---

## 4. How does it work?
Inheritance (or ABC registration) is the explicit "I belong to this family" statement. Use nominal types when the relationship is a real "is-a" and shared base behavior matters.
> 🧠 **Remember:** nominal = by name/family tree; structural = by shape.

---

## 8. Common mistakes
### Mistake 1: Expecting duck-typed classes to pass a nominal hint
A checker flags `Robot` for `x: Animal` even if it has every method.

---

## 10. Related concepts
- Structural Typing
- Protocol
- Static Typing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
