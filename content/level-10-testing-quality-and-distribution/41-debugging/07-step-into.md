---
title: "Step Into"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**"Step into" (`s` in pdb) enters the function being called on the current line.**

```python
def inner(n):
    return n * 2        # you land here after `s`

def outer():
    x = inner(5)        # paused here; `s` goes into inner
    return x
```

---

## 2. Why does it exist?
Use it when you suspect the bug is inside the called function rather than the current one.

---

## 4. How does it work?
It also steps into calls in comprehension, decorator and method machinery, which can be noisy. Use `r` (return) or "step out" to leave.
> 🧠 **Remember:** step into = go deeper.

---

## 8. Common mistakes
### Mistake 1: Stepping into library code
Use "next" for functions you trust.

---

## 10. Related concepts
- Step Over
- Step Out
- pdb

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
