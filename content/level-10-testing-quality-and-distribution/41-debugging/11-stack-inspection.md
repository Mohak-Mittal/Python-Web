---
title: "Stack Inspection"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Stack inspection means looking at the chain of function calls that led to the current line.**

```python
import inspect
def c(): return [f.function for f in inspect.stack()[:3]]
def b(): return c()
def a(): return b()
print(a())
```

```text
['c', 'b', 'a']
```

---

## 2. Why does it exist?
It answers "how did we get here?". In pdb, `w` (where) prints the stack, and `u`/`d` move up and down the frames to inspect each frame's variables.

---

## 4. How does it work?
`inspect.stack()` and `traceback.print_stack()` give the same information from code. Stack inspection is slow; use it for debugging, not hot paths.
> 💡 **Tip:** `u` lets you see the arguments the caller passed.

---

## 8. Common mistakes
### Mistake 1: Only looking at the failing frame
The real mistake is often in a caller.

---

## 10. Related concepts
- Variable Inspection
- Reading Tracebacks
- inspect

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
