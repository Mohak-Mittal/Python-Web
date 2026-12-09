---
title: "Metaclasses"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**A metaclass is the class of a class: it controls how classes are created, just as a class controls how instances are created.**

```python
class Meta(type):
    def __new__(mcs, name, bases, ns):
        ns["created_by"] = "Meta"
        return super().__new__(mcs, name, bases, ns)

class Thing(metaclass=Meta):
    pass

print(Thing.created_by, type(Thing).__name__)
```

```text
Meta Meta
```

---

## 2. Why does it exist?
They let a framework intercept class definition to validate, register or modify every class in a hierarchy automatically.

---

## 4. How does it work?
Specify with `class X(metaclass=Meta)`. Subclasses inherit the metaclass. Most jobs once done with metaclasses are now handled by `__init_subclass__` or class decorators.
> 💡 **Tip:** "Metaclasses are deeper magic than 99% of users should ever worry about." If unsure whether you need one, you do not.

---

## 8. Common mistakes
### Mistake 1: Metaclass conflicts
Combining two classes with different metaclasses raises `TypeError` unless one derives from the other.

---

## 10. Related concepts
- type as a Metaclass
- __new__ in Metaclasses
- __init_subclass__()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
