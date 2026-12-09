---
title: "Starvation"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Starvation is when a thread is never given the resource it needs because others keep getting it first.**

```python
import threading
lock = threading.Lock()

def greedy():
    while True:
        with lock:
            ...   # releases and re-acquires immediately

def polite():
    with lock:    # may wait a very long time
        ...
```

---

## 2. Why does it exist?
Unlike a deadlock, the system keeps moving, but one participant makes no progress. Unfair locks and priority schemes cause it.

---

## 4. How does it work?
Reduce lock hold time, use fair structures such as queues, and give long jobs breaks (sleep or yield) so others get a turn.
> 💡 **Tip:** a `Queue` serves requests in order, which avoids many starvation issues.

---

## 8. Common mistakes
### Mistake 1: Busy loops that re-take a lock instantly
Add a small sleep or use a Condition.

---

## 10. Related concepts
- Deadlocks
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
