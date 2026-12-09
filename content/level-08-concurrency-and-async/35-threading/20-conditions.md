---
title: "Conditions"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A `Condition` lets threads wait until something about shared state becomes true, and be notified when it changes.**

```python
import threading
cond = threading.Condition()
items = []

def consumer():
    with cond:
        while not items:
            cond.wait()
        print("got", items.pop())

t = threading.Thread(target=consumer); t.start()
with cond:
    items.append("task")
    cond.notify()
t.join()
```

```text
got task
```

---

## 2. Why does it exist?
It combines a lock with wait/notify. It's the building block of queues and producer-consumer patterns.

---

## 4. How does it work?
Always wait in a loop (`while not ready: cond.wait()`) because wakeups can be spurious. Hold the lock when calling `wait` and `notify`.
> ⚠️ **Watch out:** use `if` instead of `while` around `wait()` and you'll get rare bugs.

---

## 8. Common mistakes
### Mistake 1: Notifying without changing the state
Waiters wake, see nothing changed, and sleep again.

---

## 10. Related concepts
- Events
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
