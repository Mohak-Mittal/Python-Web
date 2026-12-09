---
title: "Clean Code"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Clean code is simple, expressive and honest: it does what its names say, with no surprises.**

```python
# Surprising
def get_user(users, name):
    users.sort()            # side effect!
    return next((u for u in users if u == name), None)

# Honest
def find_user(users, name):
    return next((u for u in users if u == name), None)

data = ["bo", "al"]
find_user(data, "al")
print(data)
```

```text
['bo', 'al']
```

---

## 2. Why does it exist?
Principles: meaningful names, small functions, one level of abstraction per function, no hidden side effects, few arguments, handle errors explicitly, and no commented-out code.

---

## 4. How does it work?
Python-specific: use comprehensions, context managers, `enumerate`, `zip`, `pathlib`, dataclasses, and exceptions rather than error codes.
> 💡 **Tip:** functions should do one thing and do it well.

---

## 8. Common mistakes
### Mistake 1: Functions with surprising side effects
Mutating arguments is a classic source of bugs.

---

## 10. Related concepts
- Code Readability
- Refactoring
- KISS

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
