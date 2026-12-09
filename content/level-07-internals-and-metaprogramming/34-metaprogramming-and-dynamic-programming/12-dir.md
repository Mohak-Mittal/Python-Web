---
title: "dir()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`dir(obj)` returns a sorted list of attribute names available on an object, including inherited ones.**

```python
class A:
    def hello(self): pass
a = A()
a.val = 1
names = dir(a)
print("hello" in names, "val" in names, "__init__" in names)
print([n for n in dir(a) if not n.startswith("_")])
```

```text
True True True
['hello', 'val']
```

---

## 2. Why does it exist?
It is your exploration tool in the REPL: "what can this object do?"

---

## 4. How does it work?
It merges instance attributes, class attributes and base classes. A class can customize it via `__dir__`. `dir()` with no argument lists names in the current scope. Results are meant for people, not guaranteed complete.

---

## 8. Common mistakes
### Mistake 1: Treating `dir()` as exact
Dynamic attributes from `__getattr__` will not appear.

---

## 10. Related concepts
- vars()
- getattr()
- globals()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
