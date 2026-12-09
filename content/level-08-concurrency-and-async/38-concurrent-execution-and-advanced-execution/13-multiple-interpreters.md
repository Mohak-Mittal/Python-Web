---
title: "Multiple Interpreters"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**Multiple interpreters let one process run several isolated Python interpreters, each with its own state (and its own GIL since 3.12).**

```python
# Python 3.14+: concurrent.interpreters (PEP 734)
from concurrent import interpreters

interp = interpreters.create()
interp.exec("print('hello from a sub-interpreter')")
```

---

## 2. Why does it exist?
They're lighter than processes and isolate state better than threads, giving a route to parallelism without removing the GIL.

---

## 4. How does it work?
The C API supported them since 3.12; a standard-library module (`concurrent.interpreters`, plus `InterpreterPoolExecutor`) arrived in 3.14. Sharing objects between interpreters is limited, so data is copied.
> 🧠 **Remember:** isolated like processes, cheaper like threads.

---

## 8. Common mistakes
### Mistake 1: Expecting to share objects directly
Pass simple data or use queues.

---

## 10. Related concepts
- GIL Impact
- Free-Threaded Execution
- CPU-Bound Tasks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
