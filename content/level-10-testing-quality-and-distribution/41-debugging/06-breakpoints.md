---
title: "Breakpoints"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**A breakpoint marks a line where the debugger should stop.**

```python
def f(items):
    for x in items:
        if x < 0:
            breakpoint()     # stop only for the suspicious case
        print(x)
```
```text
(Pdb) b 12            # set a breakpoint at line 12
(Pdb) b mod.py:30, x > 5   # conditional breakpoint
(Pdb) cl 1            # clear breakpoint 1
```

---

## 2. Why does it exist?
Instead of stepping through a thousand iterations, stop only where something is wrong. Conditional breakpoints (`if` inside code or `b line, condition`) save time.

---

## 4. How does it work?
`tbreak` sets a one-time breakpoint; `disable` and `enable` toggle them. IDE debuggers let you click the margin.
> 💡 **Tip:** wrap `breakpoint()` in an `if` to catch only the bad case.

---

## 8. Common mistakes
### Mistake 1: A breakpoint inside a hot loop with no condition
You'll press `c` thousands of times.

---

## 10. Related concepts
- pdb
- breakpoint()
- Step Over

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
