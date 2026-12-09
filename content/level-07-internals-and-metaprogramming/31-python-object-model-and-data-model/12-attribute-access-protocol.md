---
title: "Attribute Access Protocol"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**The attribute access protocol is the set of hooks `__getattribute__`, `__getattr__`, `__setattr__` and `__delattr__` behind `obj.name`.**

```python
class Spy:
    def __getattr__(self, name):
        return f"missing:{name}"
    def __setattr__(self, name, value):
        print("set", name)
        super().__setattr__(name, value)

s = Spy()
s.a = 1
print(s.a, s.b)
```

```text
set a
1 missing:b
```

---

## 2. Why does it exist?
Override them for proxies, validation and lazy loading.

---

## 4. How does it work?
`__getattribute__` runs for every lookup; `__getattr__` only after normal lookup fails. Use `super()` or `object.__setattr__` inside hooks to avoid infinite recursion.
> ⚠️ **Watch out:** `self.x = ...` inside `__setattr__` recurses forever.

---

## 8. Common mistakes
### Mistake 1: Using `__getattribute__` when `__getattr__` suffices
It slows every access.

---

## 10. Related concepts
- Attribute Resolution
- Descriptor Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
