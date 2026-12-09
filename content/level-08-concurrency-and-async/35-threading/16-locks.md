---
title: "Locks"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A `Lock` lets only one thread at a time hold it; others wait until it is released.**

```python
import threading
lock = threading.Lock()
print(lock.acquire(), lock.locked())
print(lock.acquire(blocking=False))
lock.release()
print(lock.locked())
```

```text
True True
False
False
```

---

## 2. Why does it exist?
Wrap shared updates with `with lock:`. A plain `Lock` is not reentrant: acquiring it twice in the same thread deadlocks.

---

## 4. How does it work?
`acquire(blocking=True, timeout=-1)` can time out and return `False`. Always release exactly once for every successful acquire; `with` does this for you.
> ⚠️ **Watch out:** forgetting `release()` after an exception freezes other threads.

---

## 8. Common mistakes
### Mistake 1: Using one lock to protect different data in different places inconsistently
Pair each lock with the data it guards.

---

## 10. Related concepts
- RLock
- Critical Sections
- Deadlocks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
