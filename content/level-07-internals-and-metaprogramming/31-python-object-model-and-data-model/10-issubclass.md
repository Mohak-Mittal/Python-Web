---
title: "issubclass()"
type: python-function
level: 7
topic: 31
tags: []
---

## 1. What is it?
**`issubclass(C, B)` returns True if class C is B or inherits from B (B may be a tuple).**

```python
print(issubclass(bool, int))
print(issubclass(int, (str, float)))
class A: pass
class B(A): pass
print(issubclass(B, A), issubclass(A, B))
```

```text
True
False
True False
```

---

## 2. Why does it exist?
It checks relationships between classes, not instances; useful in plugin systems and validation.

---

## 4. How does it work?
Every class is a subclass of `object` and of itself. Both arguments must be classes, or it raises `TypeError`.

---

## 8. Common mistakes
### Mistake 1: Passing an instance as the first argument
`issubclass(3, int)` raises `TypeError`.

---

## 10. Related concepts
- isinstance()
- type()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
