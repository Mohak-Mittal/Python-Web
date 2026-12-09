---
title: "Code Readability"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Readable code is written for humans first: clear names, short functions, simple flow.**

```python
# Hard to read
def f(l): return [x for x in l if x % 2 == 0 and x > 10 or x < -10]

# Easier to read
def is_big_even(n):
    return n % 2 == 0 and abs(n) > 10

def big_evens(numbers):
    return [n for n in numbers if is_big_even(n)]

print(big_evens([4, 12, -14, 15]))
```

```text
[12, -14]
```

---

## 2. Why does it exist?
Code is read far more than written. Use early returns, named intermediate values and small functions with one job.

---

## 4. How does it work?
Avoid deep nesting (more than three levels), long parameter lists and "clever" one-liners that need a comment to decode.
> 🧠 **Remember:** write for the next person, who may be you in six months.

---

## 8. Common mistakes
### Mistake 1: Clever over clear
A boring loop beats a puzzle.

---

## 10. Related concepts
- Code Maintainability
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
