---
title: "Metaprogramming Basics"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Metaprogramming is writing code that inspects or builds other code, such as classes, functions and attributes, at runtime.**

```python
def make_class(name, fields):
    def init(self, *a):
        for f, v in zip(fields, a): setattr(self, f, v)
    return type(name, (), {"__init__": init})

P = make_class("P", ["x", "y"])
p = P(1, 2)
print(p.x, p.y, type(p).__name__)
print(getattr(p, "x"), hasattr(p, "z"))
```

```text
1 2 P
1 False
```

---

## 2. Why does it exist?
It powers frameworks, ORMs and dataclasses: they generate boilerplate so you don't write it.

---

## 4. How does it work?
Tools: `type()` as a class factory, `getattr`/`setattr`, decorators, metaclasses, `__init_subclass__`, and `inspect`. Use them sparingly; plain code is easier to read.
> 💡 **Tip:** reach for decorators before metaclasses.

---

## 8. Common mistakes
### Mistake 1: Over-engineering
Dynamic magic that a simple function would do hurts readability.

---

## 10. Related concepts
- Class Definition Execution
- Decorator Evaluation Order

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
