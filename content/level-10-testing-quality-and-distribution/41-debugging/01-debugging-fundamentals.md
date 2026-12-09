---
title: "Debugging Fundamentals"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Debugging is the process of finding why a program doesn't do what you expect, and fixing it.**

```python
def average(nums):
    return sum(nums) / len(nums)

try:
    average([])
except ZeroDivisionError as e:
    print("bug found:", e)
```

```text
bug found: division by zero
```

---

## 2. Why does it exist?
A good method beats random edits: reproduce the problem, shrink it to the smallest failing case, form a hypothesis, test it, fix, then add a test so it can't return.

---

## 4. How does it work?
Tools in order of effort: read the traceback, print values, use a debugger (`pdb`), add `logging`, write a failing test. Change one thing at a time.
> 🧠 **Remember:** don't guess; observe.

---

## 8. Common mistakes
### Mistake 1: Changing several things at once
You won't know which change fixed (or broke) it.

---

## 10. Related concepts
- Reading Tracebacks
- Print Debugging
- pdb

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
