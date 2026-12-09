---
title: "Class Creation Hooks"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Class creation hooks are the points where Python lets your code take part in building a class: decorators, `__init_subclass__`, `__set_name__`, `__prepare__` and metaclass methods.**

```python
class Meta(type):
    def __init__(cls, name, bases, ns):
        print("3 metaclass init")
        super().__init__(name, bases, ns)

class Base:
    def __init_subclass__(cls, **kw):
        print("2 init_subclass")
        super().__init_subclass__(**kw)

class Attr:
    def __set_name__(self, owner, name): print("1 set_name")

class K(Base, metaclass=Meta):
    a = Attr()
```

```text
1 set_name
2 init_subclass
3 metaclass init
```

---

## 2. Why does it exist?
Choosing the right hook keeps things simple: each fires at a different moment and has a different power.

---

## 4. How does it work?
Order of events: `__prepare__`, body runs, metaclass `__new__`, then `__set_name__` on attributes, `__init_subclass__` on the parent, metaclass `__init__`, and finally any class decorator.
> 💡 **Tip:** Start with a class decorator or `__init_subclass__`; use a metaclass only when you need `__prepare__` or control over creation itself.

---

## 8. Common mistakes
### Mistake 1: Using the wrong hook for the job
`__init_subclass__` cannot change the namespace before creation.

---

## 10. Related concepts
- __init_subclass__()
- __set_name__()
- Metaclasses

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
