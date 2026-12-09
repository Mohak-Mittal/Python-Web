---
title: "type()"
type: python-function
level: 7
topic: 31
tags: []
---

## 1. What is it?
**`type(obj)` returns an object's class; `type(name, bases, dict)` creates a new class.**

```python
print(type(3), type("s"), type([]))
Dog = type("Dog", (), {"speak": lambda self: "woof"})
print(Dog().speak(), type(Dog))
```

```text
<class 'int'> <class 'str'> <class 'list'>
woof <class 'type'>
```

---

## 2. Why does it exist?
Use the one-argument form to inspect exact types and the three-argument form to build classes dynamically.

---

## 4. How does it work?
`type(x)` ignores inheritance, so `type(True) is int` is `False` but `isinstance(True, int)` is `True`. Classes are instances of `type`.

---

## 6. Parameters and return values
One arg: returns the class. Three args: returns a new class.

---

## 8. Common mistakes
### Mistake 1: Using `type(x) == T` for checks
Prefer `isinstance`, which respects subclasses.

---

## 10. Related concepts
- isinstance()
- Class Creation Protocol

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
