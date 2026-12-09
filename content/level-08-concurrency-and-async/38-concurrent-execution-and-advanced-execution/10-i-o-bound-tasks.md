---
title: "I/O-Bound Tasks"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**An I/O-bound task spends most of its time waiting for input or output such as network, disk or a database.**

```python
import time
from concurrent.futures import ThreadPoolExecutor
def fake_request(n):
    time.sleep(0.05)
    return n
with ThreadPoolExecutor(5) as ex:
    print(sum(ex.map(fake_request, range(5))))
```

```text
10
```

---

## 2. Why does it exist?
While one thread waits, others run. Five 0.05 s waits take about 0.05 s total with five threads instead of 0.25 s.

---

## 4. How does it work?
Blocking I/O releases the GIL, so threads work well. For thousands of connections `asyncio` scales better.
> 🧠 **Remember:** waiting = threads or asyncio; calculating = processes.

---

## 8. Common mistakes
### Mistake 1: Spawning a thread for every item among millions
Use a pool or `asyncio`.

---

## 10. Related concepts
- CPU-Bound Tasks
- GIL Impact
- ThreadPoolExecutor

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
