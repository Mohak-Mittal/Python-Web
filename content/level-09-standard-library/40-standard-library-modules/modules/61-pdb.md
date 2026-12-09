---
title: "pdb"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`pdb` is Python's built-in interactive debugger: pause the program, look around and step line by line.**

```python
def total(items):
    s = 0
    for n in items:
        breakpoint()     # same as: import pdb; pdb.set_trace()
        s += n
    return s

total([1, 2, 3])
```

---

## 2. Why does it exist?
Run a script under it with `python -m pdb script.py`, or use `python -m pdb -c continue script.py` to stop automatically on a crash ("post-mortem").

---

## 4. How does it work?
Commands: `n` next line, `s` step into, `c` continue, `l` list code, `p expr` print, `pp` pretty-print, `b 12` set breakpoint, `w` where, `q` quit. After an exception, `import pdb; pdb.pm()`.
> 💡 **Tip:** `breakpoint()` is the modern way to start the debugger.

---

## 8. Common mistakes
### Mistake 1: Leaving breakpoints in committed code
The program will wait for input.

---

## 10. Related concepts
- breakpoint()
- traceback
- Debugging

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
