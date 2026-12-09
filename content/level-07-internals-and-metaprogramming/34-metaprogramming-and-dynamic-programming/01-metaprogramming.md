---
title: "Metaprogramming"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Metaprogramming is writing code that inspects, generates or changes other code (classes, functions, attributes) while the program runs.**

```python
def make_greeter(word):
    def greet(name):
        return f"{word}, {name}!"
    return greet

hello = make_greeter("Hello")
print(hello("Ada"))
Point = type("Point", (), {"dims": 2})
print(Point.dims)
```

```text
Hello, Ada!
2
```

---

## 2. Why does it exist?
It removes repetitive boilerplate: frameworks like dataclasses, ORMs and Enum build classes for you using these tools.

---

## 4. How does it work?
Python offers a ladder of techniques: `getattr`/`setattr`, decorators, descriptors, `__init_subclass__`, and at the top metaclasses. Climb only as high as you need.
> 💡 **Tip:** Prefer the simplest rung. A decorator or `__init_subclass__` beats a metaclass in most cases.

---

## 8. Common mistakes
### Mistake 1: Reaching for a metaclass first
It is the heaviest tool and hard to combine with others.

---

## 10. Related concepts
- Metaclasses
- Dynamic Class Creation
- Decorator-Based Metaprogramming

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
