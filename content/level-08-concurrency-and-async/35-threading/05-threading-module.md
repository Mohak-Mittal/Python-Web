---
title: "threading Module"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**The `threading` module is Python's standard API for creating and coordinating threads.**

```python
import threading
print(threading.current_thread().name)
print(threading.active_count() >= 1)
print([n for n in ("Thread", "Lock", "Event", "Semaphore", "Barrier") if hasattr(threading, n)])
```

```text
MainThread
True
['Thread', 'Lock', 'Event', 'Semaphore', 'Barrier']
```

---

## 2. Why does it exist?
It provides `Thread`, locks, events, semaphores, conditions, barriers and thread-local storage, so you rarely need low-level tools.

---

## 4. How does it work?
Useful functions: `current_thread()`, `active_count()`, `enumerate()`, `main_thread()`. For high-level pools use `concurrent.futures`.
> 💡 **Tip:** prefer `ThreadPoolExecutor` unless you need fine control.

---

## 8. Common mistakes
### Mistake 1: Importing the old `thread` module
It's gone in Python 3; use `threading`.

---

## 10. Related concepts
- Creating Threads
- Locks
- ThreadPoolExecutor

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
