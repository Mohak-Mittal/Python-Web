---
title: "Frames"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**A frame is the runtime record of one function call, holding its local variables, current position and a link to its caller.**

```python
import sys
def inner():
    f = sys._getframe()
    print(f.f_code.co_name, "called from", f.f_back.f_code.co_name)
def outer():
    inner()
outer()
```

```text
inner called from outer
```

---

## 2. Why does it exist?
Each call creates a frame, which is why recursion keeps separate locals for every level.

---

## 4. How does it work?
Key fields: `f_locals`, `f_globals`, `f_lineno`, `f_code` and `f_back`. Following `f_back` walks up the call chain, which is how tracebacks and debuggers work.
> 🐍 **Fun fact:** Since 3.11 CPython allocates frames cheaply and only builds full frame objects when you ask for them.

---

## 8. Common mistakes
### Mistake 1: Holding frames forever
Keeping a frame reference keeps all its locals alive.

---

## 10. Related concepts
- Execution Frames
- Call Stack
- Code Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
