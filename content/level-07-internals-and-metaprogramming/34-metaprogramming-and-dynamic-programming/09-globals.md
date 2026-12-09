---
title: "globals()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`globals()` returns the dictionary holding the current module's global names and their values.**

```python
x = 10
print(globals()["x"])
globals()["y"] = 20
print(y)
print("__name__" in globals())
```

```text
10
20
True
```

---

## 2. Why does it exist?
It lets you read or create module-level names from computed strings, or look up functions by name.

---

## 4. How does it work?
It is the real, live dict, so writes create real globals. Functions have their own `__globals__` pointing to the dict of the module where they were defined.
```python
def a(): return "A"
print(globals()["a"]())
print(a.__globals__ is globals())
```

```text
A
True
```
> ⚠️ **Watch out:** Heavy use of `globals()` makes code hard to read; a plain dict is usually cleaner.

---

## 8. Common mistakes
### Mistake 1: Using `globals()` for dynamic variables
Prefer a dictionary you own.

---

## 10. Related concepts
- locals()
- vars()
- dir()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
