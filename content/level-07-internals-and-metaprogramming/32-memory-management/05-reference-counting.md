---
title: "Reference Counting"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Reference counting tracks how many references point to each object and frees it when the count reaches zero.**

```python
import sys
a = []
before = sys.getrefcount(a)
b = a
print(sys.getrefcount(a) - before)
del b
print(sys.getrefcount(a) - before)
```

```text
1
0
```

---

## 2. Why does it exist?
It gives immediate, deterministic cleanup with no pauses. The cost is a counter update on every assignment, and it cannot see cycles.

---

## 4. How does it work?
Each new name, list slot, or argument passing adds one; removing it subtracts one. `getrefcount` reports one extra because its own argument is a reference.
> 🧠 **Remember:** count hits zero = freed right now.

---

## 8. Common mistakes
### Mistake 1: Treating `getrefcount` numbers as exact
Compare differences, not absolute values.

---

## 10. Related concepts
- sys.getrefcount()
- Reference Cycles
- Garbage Collection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
