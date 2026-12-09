---
title: "Method Binding"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**Method binding is how a function stored on a class becomes a method whose first argument (`self`) is filled in automatically.**

```python
class C:
    def hi(self): return "hi"
c = C()
print(C.hi(c), c.hi())
print(type(C.__dict__["hi"]).__name__, type(c.hi).__name__)
```

```text
hi hi
function method
```

---

## 2. Why does it exist?
It explains why `self` appears without you passing it.

---

## 4. How does it work?
Functions are non-data descriptors; `c.hi` calls `function.__get__(c, C)` which returns a bound method.

---

## 8. Common mistakes
### Mistake 1: Forgetting `self` in the definition
`def hi():` fails when called on an instance.

---

## 10. Related concepts
- Bound Methods
- Non-Data Descriptors

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
