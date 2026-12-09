---
title: "Joining Processes"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`process.join()` waits until the child process has finished.**

```python
from multiprocessing import Process
import time

def slow(): time.sleep(1)

if __name__ == "__main__":
    p = Process(target=slow)
    p.start()
    p.join(timeout=0.1)
    print(p.is_alive())   # True: still running
    p.join()
    print(p.exitcode)     # 0
```

---

## 2. Why does it exist?
Join to avoid leaving zombie processes and to know the work is done. `join(timeout)` waits a limited time.

---

## 4. How does it work?
Don't join a process that is blocked writing to a full Queue you haven't read: read results first, then join.
> ⚠️ **Watch out:** joining before draining a queue can deadlock.

---

## 8. Common mistakes
### Mistake 1: Never joining
Finished children linger until the parent reaps them.

---

## 10. Related concepts
- Process Termination
- Process Execution
- Queues

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
