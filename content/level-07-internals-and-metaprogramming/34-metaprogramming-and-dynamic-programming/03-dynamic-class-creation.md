---
title: "Dynamic Class Creation"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Dynamic class creation builds a class at run time, usually by calling `type(name, bases, namespace)` with values you compute.**

```python
def make_class(name, fields):
    def __init__(self, **kw):
        for f in fields:
            setattr(self, f, kw.get(f))
    return type(name, (), {"__init__": __init__, "fields": fields})

User = make_class("User", ["name", "age"])
u = User(name="Sam", age=30)
print(User.__name__, u.name, u.age)
```

```text
User Sam 30
```

---

## 2. Why does it exist?
Handy when the shape of a class depends on data, such as config files or database tables.

---

## 4. How does it work?
`collections.namedtuple`, `dataclasses.make_dataclass` and `enum.Enum("Color", "RED GREEN")` are all dynamic class factories you can use directly.
```python
from collections import namedtuple
P = namedtuple("P", "x y")
print(P(1, 2))
```

```text
P(x=1, y=2)
```

---

## 8. Common mistakes
### Mistake 1: Forgetting the bases tuple
`type("A", {})` fails; it is `type("A", (), {})`.

---

## 10. Related concepts
- type() for Dynamic Classes
- types Module
- Metaclasses

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
