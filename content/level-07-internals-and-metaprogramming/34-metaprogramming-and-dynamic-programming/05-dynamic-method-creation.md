---
title: "Dynamic Method Creation"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Dynamic method creation attaches new functions to a class at run time so that instances can call them as methods.**

```python
class Robot:
    def __init__(self, name): self.name = name

def say(self):
    return f"{self.name} speaks"

Robot.say = say
print(Robot("R2").say())

for color in ("red", "blue"):
    setattr(Robot, f"paint_{color}", lambda self, c=color: f"{self.name} is {c}")
print(Robot("C3").paint_blue())
```

```text
R2 speaks
C3 is blue
```

---

## 2. Why does it exist?
It generates families of similar methods (like `get_x`, `get_y`) without writing each one.

---

## 4. How does it work?
A plain function stored on the class becomes a bound method automatically. To bind to a single instance use `types.MethodType`. Note the `c=color` default: it captures the loop value, since closures capture variables, not values.
```python
import types
class A: pass
a = A()
a.hi = types.MethodType(lambda self: "hi from " + type(self).__name__, a)
print(a.hi())
```

```text
hi from A
```

---

## 8. Common mistakes
### Mistake 1: Late-binding in loops
Without the default argument every generated method would use the last color.

---

## 10. Related concepts
- types Module
- setattr()
- Dynamic Class Creation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
