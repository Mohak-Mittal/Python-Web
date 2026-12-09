---
title: "Step Over"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**"Step over" (`n` in pdb) runs the current line completely, including any function it calls, and stops at the next line.**

```python
def inner(n): return n * 2
def outer():
    x = inner(5)        # `n` runs inner without entering it
    y = x + 1           # you stop here
    return y
```

---

## 2. Why does it exist?
Use it to move quickly through code you've already verified.

---

## 4. How does it work?
If the line raises an exception, the debugger stops there. If the line contains a breakpoint call inside, it stops there instead.
> 💡 **Tip:** use `n` by default and `s` only when you want to look inside.

---

## 8. Common mistakes
### Mistake 1: Stepping over the one call that contains the bug
If values look wrong after a line, restart and step into it.

---

## 10. Related concepts
- Step Into
- Step Out
- Breakpoints

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
