---
title: "Deep Copy"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**A deep copy recursively copies the container and everything inside it.**

```python
import copy
a = 1, 2], [3
b = copy.deepcopy(a)
b[0].append(99)
print(a, b)
```

```text
1, 2], [3 1, 2, 99], [3
```

---

## 2. Why does it exist?
Use it when you need a fully independent clone of nested data. It costs time and memory and handles cycles safely through a memo table.

---

## 4. How does it work?
Classes can customise copying with `__copy__` and `__deepcopy__`. Some objects (open files, locks, sockets) can't be copied.
> 💡 **Tip:** if you only change one level, a shallow copy of that level is enough.

---

## 8. Common mistakes
### Mistake 1: Deep-copying huge structures in a loop
Rebuild only what changes.

---

## 10. Related concepts
- Shallow Copy
- copy Module
- Object Lifetime

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
