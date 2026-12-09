---
title: "pdb"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**`pdb` is Python's interactive debugger: pause, inspect and step through code.**

```python
import pdb

def f(x):
    y = x * 2
    pdb.set_trace()      # or: breakpoint()
    return y + 1

f(5)
```

---

## 2. Why does it exist?
At the `(Pdb)` prompt use `n` (next), `s` (step into), `c` (continue), `p expr` (print), `l` (list), `w` (where), `q` (quit).

---

## 4. How does it work?
Start a whole script under it with `python -m pdb script.py`. In editors such as VS Code and PyCharm, graphical debuggers offer the same ideas with clicks.
> 💡 **Tip:** `pp` pretty-prints big structures.

---

## 8. Common mistakes
### Mistake 1: Pressing `n` when you need `s`
`n` steps over a call; `s` steps into it.

---

## 10. Related concepts
- Breakpoints
- Step Into
- Step Over

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
