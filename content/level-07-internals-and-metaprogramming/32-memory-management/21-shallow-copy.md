---
title: "Shallow Copy"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**A shallow copy makes a new container but reuses the same inner objects.**

```python
import copy
a = 1, 2], [3
b = copy.copy(a)
b[0].append(99)
print(a, b[0] is a[0])
```

```text
1, 2, 99], [3 True
```

---

## 2. Why does it exist?
It's fast and enough when items are immutable. With nested mutable items, both copies share them, so changes show up in both.

---

## 4. How does it work?
Ways to make one: `copy.copy(x)`, `x.copy()`, `list(x)`, `x[:]`, `dict(x)`. All are shallow.
> ⚠️ **Watch out:** `b = a` is not a copy at all; it's the same object.

---

## 8. Common mistakes
### Mistake 1: Thinking `list(a)` copies nested lists
Only the outer list is new.

---

## 10. Related concepts
- Deep Copy
- copy Module
- Reference Counting

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
