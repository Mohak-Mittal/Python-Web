---
title: "@property"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`@property` lets a method be read like an attribute, so you can add logic behind plain-looking access.**

```python
class Circle:
    def __init__(self, r): self._r = r
    @property
    def area(self):
        return round(3.14159 * self._r ** 2, 2)

print(Circle(2).area)
```

```text
12.57
```

---

## 2. Why does it exist?
You can start with a simple attribute and later add validation or computation without changing callers.

---

## 4. How does it work?
Add a setter with `@name.setter` to validate writes.

```python
class Temp:
    def __init__(self): self._c = 0
    @property
    def c(self): return self._c
    @c.setter
    def c(self, v):
        if v < -273.15: raise ValueError("too cold")
        self._c = v

t = Temp(); t.c = 25
print(t.c)
try:
    t.c = -300
except ValueError as e:
    print(e)
```

```text
25
too cold
```

---

## 8. Common mistakes
### Mistake 1: Property setter with a different name
Use the same name for getter and setter, or you create a separate property.

---

## 10. Related concepts
- `@cached_property`
- Descriptors
- Encapsulation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
