---
title: "Object References"
type: python-concept
level: 7
topic: 31
tags: []
---

## 1. What is it?
**A reference is a name (or container slot) that points to an object; assignment copies the reference, not the object.**

```python
a = [1]
b = a
b.append(2)
print(a)
def add(lst): lst.append(9)
add(a)
print(a)
```

```text
[1, 2]
[1, 2, 9]
```

---

## 2. Why does it exist?
Changing a mutable object through one reference shows up through all of them, like two people sharing one document link.

---

## 4. How does it work?
Function arguments are passed as references too ("pass by object reference"). Rebinding a parameter doesn't affect the caller; mutating it does.

---

## 8. Common mistakes
### Mistake 1: `b = a` to make a copy
Use `a.copy()` or `list(a)`.

---

## 10. Related concepts
- Object Identity
- Shallow Copy
- Python Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
