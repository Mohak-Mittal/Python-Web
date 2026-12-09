---
title: "Execution Frames"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**An execution frame is the frame currently running code, with its own local namespace, instruction pointer and value stack.**

```python
import inspect
def show():
    x = 10
    fr = inspect.currentframe()
    print(fr.f_locals)
    print(fr.f_lineno > 0)
show()
```

```text
{'x': 10, 'fr': <frame at 0x7f2e72475700, file '<string>', line 5, code show>}
True
```

---

## 2. Why does it exist?
Understanding it clarifies scope: each running function owns one frame, and names are looked up local, enclosing, global, builtin.

---

## 4. How does it work?
Module-level code runs in a frame whose locals and globals are the same dict. A frame ends when its function returns or raises; generators keep their frame alive between `yield`s.
```python
def gen():
    n = 1
    yield n
    n += 1
    yield n
g = gen()
next(g)
print(g.gi_frame.f_locals)
```

```text
{'n': 1}
```

---

## 8. Common mistakes
### Mistake 1: Writing to `f_locals` and expecting it to stick
For functions, changes to the snapshot dict usually do not affect real variables.

---

## 10. Related concepts
- Frames
- Call Stack
- Python Virtual Machine

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
