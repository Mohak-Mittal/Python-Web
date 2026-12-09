---
title: "Call Stack"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The call stack is the chain of active frames, with the newest call on top, that Python unwinds as functions return.**

```python
import traceback
def a(): b()
def b(): c()
def c():
    for fs in traceback.extract_stack()[-4:-1]:
        print(fs.name)
a()
```

```text
<module>
a
b
```

---

## 2. Why does it exist?
It records "where to go back to". Tracebacks are just a printout of this stack when an exception occurs.

---

## 4. How does it work?
Each call pushes a frame; each return pops one. The depth is limited to prevent runaway recursion.
```python
import sys
print(sys.getrecursionlimit())
def down(n): return down(n + 1)
try:
    down(0)
except RecursionError as e:
    print("RecursionError")
```

```text
1000
RecursionError
```
> 💡 **Tip:** Use loops instead of deep recursion; Python does not optimize tail calls.

---

## 8. Common mistakes
### Mistake 1: Raising the recursion limit to hide a bug
You may crash the interpreter instead of getting a clean error.

---

## 10. Related concepts
- Frames
- Execution Frames
- Python Virtual Machine

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
