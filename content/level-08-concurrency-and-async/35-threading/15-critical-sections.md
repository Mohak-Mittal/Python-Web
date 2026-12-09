---
title: "Critical Sections"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A critical section is the piece of code that touches shared data and must run by one thread at a time.**

```python
import threading
lock = threading.Lock()
total = 0
def add():
    global total
    for _ in range(10_000):
        with lock:          # critical section
            total += 1

ts = [threading.Thread(target=add) for _ in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print(total)
```

```text
40000
```

---

## 2. Why does it exist?
Keep it as small as possible: only the shared read-modify-write, not slow work such as I/O, otherwise threads queue up.

---

## 4. How does it work?
Use `with lock:` so the lock is released even if an exception happens.
> 💡 **Tip:** compute outside the lock, update inside.

---

## 8. Common mistakes
### Mistake 1: Holding a lock while doing I/O
Every other thread stalls.

---

## 10. Related concepts
- Locks
- Race Conditions
- Deadlocks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
