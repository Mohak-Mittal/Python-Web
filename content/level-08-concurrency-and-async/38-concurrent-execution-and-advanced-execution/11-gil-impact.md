---
title: "GIL Impact"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**The GIL means only one thread runs Python bytecode at a time, which limits speed-ups from threads on CPU-bound code.**

```python
import threading

def spin(n):
    while n: n -= 1

# Two threads take about as long as running both sequentially
ts = [threading.Thread(target=spin, args=(10_000_000,)) for _ in range(2)]
for t in ts: t.start()
for t in ts: t.join()
```

---

## 2. Why does it exist?
It protects CPython's internal state, but threads effectively take turns. I/O waits and many C libraries release it, so I/O-bound threads still help.

---

## 4. How does it work?
Workarounds: processes, C extensions that release the GIL, `asyncio` for I/O, or the free-threaded build (3.13+). Python 3.12 also gives each sub-interpreter its own GIL.
> ⚠️ **Watch out:** timing results depend on version and machine; always measure.

---

## 8. Common mistakes
### Mistake 1: Blaming the GIL for slow I/O code
I/O waits already release it.

---

## 10. Related concepts
- Free-Threaded Execution
- CPU-Bound Tasks
- Multiple Interpreters

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
