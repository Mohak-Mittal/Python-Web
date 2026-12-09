---
title: "Refactoring"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Refactoring changes the structure of code without changing what it does, to make it clearer or easier to extend.**

```python
# Before
def price(items):
    t = 0
    for i in items:
        t = t + i[0] * i[1]
    return t
# After: same behavior, clearer
def price(items):
    return sum(unit_price * qty for unit_price, qty in items)
print(price([(2, 3), (5, 1)]))
```

```text
11
```

---

## 2. Why does it exist?
Do it with tests as a safety net: change structure in small steps and rerun the tests after each one. Never mix refactoring with new features in the same commit.

---

## 4. How does it work?
Common moves: rename, extract function, inline variable, replace conditionals with polymorphism, remove duplication.
> 🧠 **Remember:** refactoring without tests is just rewriting.

---

## 8. Common mistakes
### Mistake 1: Big-bang rewrites
Many small safe steps beat one huge risky one.

---

## 10. Related concepts
- Code Maintainability
- DRY
- Test Automation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
