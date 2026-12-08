---
title: "@classmethod"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`@classmethod` makes a method receive the class itself (`cls`) as its first argument instead of an instance.**

```python
class Pizza:
    def __init__(self, toppings): self.toppings = toppings
    @classmethod
    def margherita(cls):
        return cls(["tomato", "mozzarella"])

p = Pizza.margherita()
print(type(p).__name__, p.toppings)
```

```text
Pizza ['tomato', 'mozzarella']
```

---

## 2. Why does it exist?
It is the idiomatic way to write alternative constructors, and it respects subclasses.

---

## 4. How does it work?
`cls` is whichever class the method was called on, so `Sub.margherita()` returns a `Sub`.

```python
class A:
    @classmethod
    def make(cls): return cls()
class B(A): pass
print(type(B.make()).__name__)
```

```text
B
```

---

## 8. Common mistakes
### Mistake 1: Hard-coding the class name inside
`return Pizza(...)` breaks subclasses; use `cls(...)`.

---

## 10. Related concepts
- `@staticmethod`
- Alternative constructors
- Inheritance

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
