---
title: "Process Locks"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**A multiprocessing `Lock` lets only one process at a time enter a critical section.**

```python
from multiprocessing import Process, Lock, Value

def inc(lock, v):
    for _ in range(1000):
        with lock:
            v.value += 1

if __name__ == "__main__":
    lock = Lock()
    v = Value("i", 0, lock=False)
    ps = [Process(target=inc, args=(lock, v)) for _ in range(4)]
    for p in ps: p.start()
    for p in ps: p.join()
    print(v.value)   # 4000
```

---

## 2. Why does it exist?
It's the process-level equivalent of `threading.Lock`: it works through the operating system.

---

## 4. How does it work?
Use `with lock:`. Keep the guarded section tiny. A killed process can leave a lock held forever.
> ⚠️ **Watch out:** terminating a process that holds a lock blocks everyone else.

---

## 8. Common mistakes
### Mistake 1: Creating a new Lock in each child
Create it once in the parent and pass it in.

---

## 10. Related concepts
- Process Synchronization
- Process Semaphores
- Shared Values

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
