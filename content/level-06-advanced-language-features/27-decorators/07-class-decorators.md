---
title: "Class Decorators"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A class decorator is a function that receives a class, may modify it, and returns a class.**

```python
def add_hello(cls):
    cls.hello = lambda self: f"I am {type(self).__name__}"
    return cls

@add_hello
class Dog: pass

print(Dog().hello())
```

```text
I am Dog
```

---

## 2. Why does it exist?
It extends classes with methods, registration or validation without inheritance or metaclasses. `@dataclass` is the famous example.

---

## 4. How does it work?
```python
def singleton(cls):
    instances = {}
    def get(*a, **k):
        if cls not in instances:
            instances[cls] = cls(*a, **k)
        return instances[cls]
    return get

@singleton
class Config: pass

print(Config() is Config())
```

```text
True
```
> ⚠️ **Watch out:** returning a function (as above) means the name `Config` is no longer a class.

---

## 8. Common mistakes
### Mistake 1: Replacing the class with a function
`isinstance(x, Config)` then breaks.

---

## 10. Related concepts
- Method Decorators
- Dataclasses
- Metaclasses

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
