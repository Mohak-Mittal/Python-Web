---
title: "Deadlocks"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A deadlock is when threads wait for each other forever, each holding something the other needs.**

```python
import threading
a, b = threading.Lock(), threading.Lock()

def t1():
    with a:
        with b: ...   # needs b while holding a

def t2():
    with b:
        with a: ...   # needs a while holding b
```

---

## 2. Why does it exist?
If both threads grab their first lock at the same time, each waits for the other's lock and nothing ever finishes.

---

## 4. How does it work?
Prevent it by always acquiring locks in the same global order, holding as few locks as possible, using timeouts (`acquire(timeout=...)`), or using queues.
> ⚠️ **Watch out:** deadlocks are timing-dependent and hard to reproduce.

---

## 8. Common mistakes
### Mistake 1: Acquiring locks in different orders in different functions
Pick one order and keep to it.

---

## 10. Related concepts
- Starvation
- Locks
- Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
