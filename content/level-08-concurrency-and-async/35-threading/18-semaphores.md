---
title: "Semaphores"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A semaphore allows up to N threads into a section at once.**

```python
import threading
sem = threading.Semaphore(2)
print(sem.acquire(), sem.acquire(), sem.acquire(blocking=False))
sem.release(); sem.release()
```

```text
True True False
```

---

## 2. Why does it exist?
Use it to limit concurrent access to something limited: database connections, API calls or downloads.

---

## 4. How does it work?
Each `acquire` lowers the counter and blocks at zero; each `release` raises it. `BoundedSemaphore` raises an error if you release too many times.
> 🎯 **Real world:** allow at most 5 simultaneous requests to a rate-limited API.

---

## 8. Common mistakes
### Mistake 1: Releasing without acquiring
That grows the allowance silently; use `BoundedSemaphore`.

---

## 10. Related concepts
- Locks
- Events
- Conditions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
