---
title: "Step Out"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**"Step out" (`r` in pdb: run until return) finishes the current function and stops where it returns.**

```python
def helper(x):
    y = x * 2           # `r` here finishes helper
    return y            # ...and stops at the caller's next step

def main():
    z = helper(4)       # you resume here with z assigned
    return z
```

---

## 2. Why does it exist?
When you've stepped into a function and checked what you need, step out instead of pressing `n` many times.

---

## 4. How does it work?
IDE debuggers call it "Step Out" or "Step Return". In pdb, `r` runs until the current function returns; `c` continues to the next breakpoint.
> 🧠 **Remember:** `s` in, `n` over, `r` out.

---

## 8. Common mistakes
### Mistake 1: Using `c` when you meant `r`
`c` runs to the next breakpoint, maybe the end.

---

## 10. Related concepts
- Step Into
- Step Over
- pdb

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
