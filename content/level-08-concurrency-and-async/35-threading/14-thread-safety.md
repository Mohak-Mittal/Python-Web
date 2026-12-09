---
title: "Thread Safety"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Code is thread-safe if it behaves correctly when many threads use it at once.**

```python
import queue, threading
q = queue.Queue()
def put(n): q.put(n)
ts = [threading.Thread(target=put, args=(i,)) for i in range(5)]
for t in ts: t.start()
for t in ts: t.join()
print(sorted(q.get() for _ in range(5)))
```

```text
[0, 1, 2, 3, 4]
```

---

## 2. Why does it exist?
`queue.Queue` does its own locking, so threads can share it safely. Plain lists and dicts have atomic single operations but not safe multi-step updates.

---

## 4. How does it work?
Strategies: share nothing, share immutable data, pass messages through queues, or guard shared state with locks.
> 🎯 **Real world:** a producer/consumer pipeline built on `Queue` rarely needs explicit locks.

---

## 8. Common mistakes
### Mistake 1: Check-then-act on a shared dict
`if k not in d: d[k] = ...` can race; use a lock.

---

## 10. Related concepts
- Race Conditions
- Locks
- Critical Sections

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
