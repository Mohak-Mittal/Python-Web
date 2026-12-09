---
title: "inspect"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**`inspect` examines live objects, signatures and the call stack, which is useful for debugging and frameworks.**

```python
import inspect
def f(a, b=2, *args, **kw): ...
print(inspect.signature(f))
def whoami(): return inspect.currentframe().f_code.co_name
print(whoami(), inspect.isfunction(f), inspect.getmodule(f).__name__)
print(inspect.getsource(whoami).splitlines()[0])
```

```text
(a, b=2, *args, **kw)
whoami True __main__
def whoami(): return inspect.currentframe().f_code.co_name
```

---

## 2. Why does it exist?
`getmembers`, `signature`, `getsource`, `stack`, `currentframe` let you ask "what is this object and who called me?".

---

## 4. How does it work?
Use it in debugging helpers like "log the caller's name". Frames hold references to local variables, so delete frame references when done to avoid memory leaks.
> ⚠️ **Watch out:** keeping a frame object alive keeps all its variables alive.

---

## 8. Common mistakes
### Mistake 1: Storing frames
Extract what you need, then drop the frame.

---

## 10. Related concepts
- Stack Inspection
- traceback
- Variable Inspection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
