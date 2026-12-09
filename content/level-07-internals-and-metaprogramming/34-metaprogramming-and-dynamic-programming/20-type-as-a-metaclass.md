---
title: "type as a Metaclass"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`type` is the default metaclass: every normal class is an instance of `type`, and `type` is even an instance of itself.**

```python
class A: pass
print(type(A))
print(type(type))
print(isinstance(A, type), isinstance(A(), A))
print(issubclass(int, object), type(int))
```

```text
<class 'type'>
<class 'type'>
True True
True <class 'type'>
```

---

## 2. Why does it exist?
It explains "classes are objects": a class statement ends by calling `type(name, bases, ns)`.

---

## 4. How does it work?
Custom metaclasses subclass `type` and override `__new__`, `__init__` or `__call__`. Overriding `__call__` on a metaclass controls instance creation, which is how a singleton can be done.
```python
class Single(type):
    _inst = {}
    def __call__(cls, *a, **k):
        if cls not in cls._inst:
            cls._inst[cls] = super().__call__(*a, **k)
        return cls._inst[cls]
class Conf(metaclass=Single): pass
print(Conf() is Conf())
```

```text
True
```

---

## 8. Common mistakes
### Mistake 1: Subclassing `object` and expecting metaclass powers
A metaclass must derive from `type`.

---

## 10. Related concepts
- Metaclasses
- __new__ in Metaclasses
- type() for Dynamic Classes

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
