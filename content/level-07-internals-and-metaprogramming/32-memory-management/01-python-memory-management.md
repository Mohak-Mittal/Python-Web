---
title: "Python Memory Management"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Python manages memory for you: it allocates objects, counts references to them, and frees them when nobody uses them any more.**

```python
import sys
x = [1, 2, 3]
y = x
print(x is y, sys.getsizeof(x) > 0)
del x
print(y)
```

```text
True True
[1, 2, 3]
```

---

## 2. Why does it exist?
You rarely free memory by hand. Knowing the model (reference counting plus a cycle collector) helps you avoid leaks and write lean programs.

---

## 4. How does it work?
CPython keeps all objects on a private heap. Each object has a reference count; when it hits zero the memory returns to Python's allocator. A garbage collector handles reference cycles.
> 🧠 **Remember:** names are labels pointing at objects; memory is freed when the last label goes away.

---

## 8. Common mistakes
### Mistake 1: Thinking `del x` frees the object
`del` removes the name only. The object lives on while other references exist.

---

## 10. Related concepts
- Reference Counting
- Garbage Collection
- Object Lifetime

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
