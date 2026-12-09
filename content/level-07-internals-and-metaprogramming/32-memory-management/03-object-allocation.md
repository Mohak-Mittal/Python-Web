---
title: "Object Allocation"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Object allocation is Python reserving memory for a new object when you create it.**

```python
a = [1, 2]
b = [1, 2]
print(a == b, a is b, id(a) != id(b))
```

```text
True False True
```

---

## 2. Why does it exist?
Every literal list, dict or instance creates a fresh object. Small immutable values (some ints, strings) may be shared instead.

---

## 4. How does it work?
CPython asks its allocator (`pymalloc`) for small blocks and the system allocator for large ones. Calling a class runs `__new__` to allocate, then `__init__` to set up.
> 🐍 **Fun fact:** `object.__new__(cls)` is what finally allocates a normal instance.

---

## 8. Common mistakes
### Mistake 1: Assuming equal objects are the same object
Use `==` for value equality and `is` for identity.

---

## 10. Related concepts
- Object Deallocation
- Memory Pools
- Interning

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
