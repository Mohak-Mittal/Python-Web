---
title: "type()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`type(obj)` returns an object's class; `type(name, bases, dict)` creates a new class.**

```python
print(type(5), type("a"), type([]), type(type))
Dog = type("Dog", (), {"sound": "woof"})
print(Dog().sound, Dog.__name__)
```

```text
<class 'int'> <class 'str'> <class 'list'> <class 'type'>
woof Dog
```

---

## 2. Why does it exist?
Use `isinstance` for checks and `type` for exact classes or dynamic class creation. `type` is the default metaclass: every class is an instance of it.

---

## 6. Parameters and return values
### Parameters and returns
- `type(obj)` returns the class.
- `type(name, bases, namespace)` returns a new class.
> 💡 **Tip:** `type(x) is int` is exact; `isinstance(x, int)` includes subclasses.

---

## 8. Common mistakes
### Mistake 1: Using `type(x) == str` for validation
Prefer `isinstance`.

---

## 10. Related concepts
- isinstance()
- object()
- Metaclasses

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
