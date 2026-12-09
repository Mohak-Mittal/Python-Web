---
title: "__prepare__()"
type: python-method
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`__prepare__(mcs, name, bases)` is a metaclass classmethod that returns the mapping object used as the class body's namespace.**

```python
class Meta(type):
    @classmethod
    def __prepare__(mcs, name, bases):
        print("prepare", name)
        return {}
    def __new__(mcs, name, bases, ns):
        print("new", name)
        return super().__new__(mcs, name, bases, ns)

class C(metaclass=Meta):
    pass
```

```text
prepare C
new C
```

---

## 2. Why does it exist?
Returning a special mapping lets you see names as they are defined, for example to forbid duplicates or track ordering.

---

## 4. How does it work?
It runs before the class body executes, so the order is: prepare, body, new. Because class dicts are ordered (3.6+), a custom namespace is rarely needed now.
```python
class NoDup(dict):
    def __setitem__(self, k, v):
        if k in self:
            raise TypeError(f"duplicate {k}")
        super().__setitem__(k, v)
class M(type):
    @classmethod
    def __prepare__(mcs, name, bases): return NoDup()
try:
    class X(metaclass=M):
        def f(self): pass
        def f(self): pass
except TypeError as e:
    print(e)
```

```text
duplicate f
```

---

## 8. Common mistakes
### Mistake 1: Returning a non-mapping
It must support item assignment.

---

## 10. Related concepts
- Metaclasses
- __new__ in Metaclasses
- Class Creation Hooks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
