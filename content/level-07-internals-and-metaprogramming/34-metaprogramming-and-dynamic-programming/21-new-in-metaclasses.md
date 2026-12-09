---
title: "__new__ in Metaclasses"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**A metaclass's `__new__(mcs, name, bases, namespace)` runs when a class is defined and can modify the namespace before the class exists.**

```python
class Upper(type):
    def __new__(mcs, name, bases, ns):
        new_ns = {k.upper() if not k.startswith("__") else k: v
                  for k, v in ns.items()}
        return super().__new__(mcs, name, bases, new_ns)

class Cfg(metaclass=Upper):
    host = "x"
    port = 1

print(Cfg.HOST, Cfg.PORT, hasattr(Cfg, "host"))
```

```text
x 1 False
```

---

## 2. Why does it exist?
Use it when you must alter the namespace before creation, for example to rename members or inject methods.

---

## 4. How does it work?
Parameters: the metaclass itself, the class name, a tuple of bases, and the class body dict. Always return `super().__new__(...)`. `__init__` of the metaclass runs afterwards on the finished class, so use it when you only need to inspect.

---

## 8. Common mistakes
### Mistake 1: Forgetting to return the new class
Then the name is bound to `None`.

---

## 10. Related concepts
- Metaclasses
- __prepare__()
- __init_subclass__()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
