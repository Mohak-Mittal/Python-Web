---
title: "Process Semaphores"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**A multiprocessing `Semaphore` limits how many processes may use a resource at once.**

```python
from multiprocessing import Process, Semaphore
import time

def job(sem, n):
    with sem:             # at most 2 at a time
        time.sleep(0.1)

if __name__ == "__main__":
    sem = Semaphore(2)
    ps = [Process(target=job, args=(sem, i)) for i in range(5)]
    for p in ps: p.start()
    for p in ps: p.join()
```

---

## 2. Why does it exist?
Great for capping concurrent use of a scarce resource such as a GPU, license or API.

---

## 4. How does it work?
It works like `threading.Semaphore` but across processes. `BoundedSemaphore` guards against extra releases.
> 🎯 **Real world:** limit simultaneous heavy model loads to avoid running out of RAM.

---

## 8. Common mistakes
### Mistake 1: Forgetting to release on errors
Use `with sem:`.

---

## 10. Related concepts
- Process Locks
- Process Synchronization
- Process Pools

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
