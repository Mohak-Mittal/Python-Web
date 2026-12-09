---
title: "super()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`super()` gives access to the parent class's methods, following the method resolution order (MRO).**

```python
class Animal:
    def speak(self): return "..."
class Dog(Animal):
    def speak(self): return super().speak() + " Woof"
print(Dog().speak())
print([c.__name__ for c in Dog.__mro__])
```

```text
... Woof
['Dog', 'Animal', 'object']
```

---

## 2. Why does it exist?
Use it to extend, not replace, parent behavior, especially in `__init__`. It cooperates with multiple inheritance.

---

## 6. Parameters and return values
### Parameters and returns
- `super()` with no arguments inside a method.
- Returns a proxy that looks up names on the next class in the MRO.
> 🧠 **Remember:** `super()` means "next in line", not necessarily "the direct parent".

---

## 8. Common mistakes
### Mistake 1: Forgetting `super().__init__()` in a subclass
The parent's setup is skipped.

---

## 10. Related concepts
- object()
- classmethod()
- type()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
