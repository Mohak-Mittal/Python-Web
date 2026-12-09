---
title: "Object Deallocation"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Object deallocation is the object's memory being released after nothing refers to it.**

```python
class Noisy:
    def __del__(self):
        print("freed")

n = Noisy()
n = None
print("after")
```

```text
freed
after
```

---

## 2. Why does it exist?
In CPython this normally happens the instant the last reference disappears, which makes cleanup predictable (unlike many other languages).

---

## 4. How does it work?
`__del__` runs just before deallocation. Don't rely on it for important cleanup: use `with` or `try/finally`. Other implementations (PyPy) free objects later.
> ⚠️ **Watch out:** `__del__` may not run at interpreter shutdown.

---

## 8. Common mistakes
### Mistake 1: Using `__del__` to close files
Use a context manager instead.

---

## 10. Related concepts
- Reference Counting
- Object Lifetime
- Garbage Collection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
