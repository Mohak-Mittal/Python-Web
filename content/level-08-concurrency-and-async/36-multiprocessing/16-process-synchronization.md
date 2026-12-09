---
title: "Process Synchronization"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**Process synchronization coordinates processes with locks, semaphores, events and similar primitives.**

```python
from multiprocessing import Process, Lock

def printer(lock, name):
    with lock:
        print("hello from", name)

if __name__ == "__main__":
    lock = Lock()
    ps = [Process(target=printer, args=(lock, f"p{i}")) for i in range(3)]
    for p in ps: p.start()
    for p in ps: p.join()
```

---

## 2. Why does it exist?
Without it, output from different processes can interleave and shared files or memory can be corrupted.

---

## 4. How does it work?
`multiprocessing` offers `Lock`, `RLock`, `Semaphore`, `Event`, `Condition` and `Barrier`, mirroring `threading`. They must be passed to children as arguments.
> 💡 **Tip:** prefer message passing (Queues) to reduce what needs locks.

---

## 8. Common mistakes
### Mistake 1: Using `threading.Lock` between processes
It only works inside one process.

---

## 10. Related concepts
- Process Locks
- Process Semaphores
- Shared Memory

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
