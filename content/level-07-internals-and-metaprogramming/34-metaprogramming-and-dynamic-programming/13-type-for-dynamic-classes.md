---
title: "type() for Dynamic Classes"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Calling `type(name, bases, dict)` with three arguments creates a brand-new class at run time.**

```python
def hello(self): return "hi " + self.name
Person = type("Person", (object,), {"name": "anon", "hello": hello})
p = Person()
print(p.hello())
print(Person.__name__, Person.__mro__[1].__name__)
```

```text
hi anon
Person object
```

---

## 2. Why does it exist?
It is exactly what a `class` statement does behind the scenes, so you can generate classes from data.

---

## 4. How does it work?
The three arguments: class name string, tuple of base classes, and a dict of attributes and methods. Inheritance works as usual.
```python
class Base:
    def who(self): return "base"
Child = type("Child", (Base,), {})
print(Child().who(), isinstance(Child(), Base))
```

```text
base True
```
> 🧠 **Remember:** `type(x)` with one argument asks the type; with three it makes a type.

---

## 8. Common mistakes
### Mistake 1: Wrong argument types
Bases must be a tuple, even with one item: `(Base,)`.

---

## 10. Related concepts
- Dynamic Class Creation
- type as a Metaclass
- types Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
