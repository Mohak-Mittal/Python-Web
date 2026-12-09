---
title: "Object Identity"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**Object identity is the unique, unchanging "who is this object" of an instance during its lifetime, exposed by `id()` and tested with `is`.**

```python
a = [1, 2]
b = a
c = [1, 2]
print(a is b, a is c, a == c)
```

```text
True False True
```

---

## 2. Why does it exist?
Identity tells you whether two names point at the very same object, which matters for mutable data.

---

## 4. How does it work?
Identity never changes while the object lives. Two equal objects may be separate (`a == c` but not `a is c`).
> ⚠️ **Watch out:** in CPython the id is the memory address, but don't rely on that.

---

## 8. Common mistakes
### Mistake 1: Using `is` to compare values
Use `==` for numbers and strings.

---

## 10. Related concepts
- id()
- is
- Object Equality

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
