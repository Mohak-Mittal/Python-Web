---
title: "KISS"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**KISS, "Keep It Simple", says to choose the simplest design that solves the problem.**

```python
# Over-engineered
class AdderFactory:
    def create(self): return lambda a, b: a + b
print(AdderFactory().create()(2, 3))

# Simple
def add(a, b): return a + b
print(add(2, 3))
```

```text
5
5
```

---

## 2. Why does it exist?
Simple code has fewer bugs and is faster to change. Don't build for imagined future needs (YAGNI: "you aren't gonna need it").

---

## 4. How does it work?
Prefer plain functions and built-in types over class hierarchies until complexity demands them.
> 💡 **Tip:** if you can't explain the design in a minute, simplify it.

---

## 8. Common mistakes
### Mistake 1: Adding layers "just in case"
Every layer is something to maintain.

---

## 10. Related concepts
- DRY
- Clean Code
- PEP 20

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
