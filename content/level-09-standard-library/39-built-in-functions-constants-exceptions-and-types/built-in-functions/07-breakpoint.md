---
title: "breakpoint()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`breakpoint()` drops you into the debugger at that line.**

```python
def total(items):
    s = 0
    for n in items:
        breakpoint()      # opens pdb here
        s += n
    return s
```

---

## 2. Why does it exist?
It's the quickest way to inspect variables mid-run. By default it starts `pdb`; commands include `n` (next), `s` (step), `c` (continue), `p expr` (print), `q` (quit).

---

## 4. How does it work?
Set `PYTHONBREAKPOINT=0` to disable all breakpoints, or point it at another debugger such as `ipdb`.
> 💡 **Tip:** remember to remove them before committing.

---

## 8. Common mistakes
### Mistake 1: Leaving it in production code
It freezes the program waiting for input.

---

## 10. Related concepts
- Debugging
- help()
- pdb Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
