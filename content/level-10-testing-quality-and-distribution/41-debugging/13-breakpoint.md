---
title: "breakpoint()"
type: python-function
level: 10
topic: 41
tags: []
---

## 1. What is it?
**`breakpoint()` (3.7+) pauses the program and starts the configured debugger, `pdb` by default.**

```python
def process(order):
    total = sum(order["prices"])
    breakpoint()            # (Pdb) prompt appears here
    return total
```

---

## 2. Why does it exist?
It replaces `import pdb; pdb.set_trace()`. The `PYTHONBREAKPOINT` environment variable chooses another debugger (for example `ipdb.set_trace`) or disables it with `0`.

---

## 4. How does it work?
Set `PYTHONBREAKPOINT=0` in production to ignore stray calls. `sys.breakpointhook` is the hook behind it.
> ⚠️ **Watch out:** a leftover `breakpoint()` hangs a server waiting for input.

---

## 8. Common mistakes
### Mistake 1: Committing a `breakpoint()`
Use a linter or pre-commit rule to catch it.

---

## 10. Related concepts
- pdb
- Breakpoints
- Debugging Fundamentals

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
