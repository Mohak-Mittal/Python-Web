---
title: "Process Termination"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`terminate()` stops a process immediately; it should be a last resort.**

```python
from multiprocessing import Process
import time

def forever():
    while True: time.sleep(0.1)

if __name__ == "__main__":
    p = Process(target=forever)
    p.start()
    p.terminate()
    p.join()
    print(p.exitcode)   # -15 on Linux (SIGTERM)
```

---

## 2. Why does it exist?
Unlike threads, processes can be stopped from outside. But no cleanup code (`finally`, locks release) runs in the child.

---

## 4. How does it work?
Better: signal the child with an `Event` and let it exit by itself. `kill()` (3.7+) sends SIGKILL. Daemon processes are terminated automatically when the parent exits.
> 💡 **Tip:** use an Event to say "please stop".

---

## 8. Common mistakes
### Mistake 1: Terminating a process that holds a lock or queue
Shared objects can be left corrupted.

---

## 10. Related concepts
- Joining Processes
- Process Synchronization
- Process Execution

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
