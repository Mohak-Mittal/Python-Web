---
title: "queue Module"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**The `queue` module provides thread-safe queues (`Queue`, `LifoQueue`, `PriorityQueue`) for passing work between threads.**

```python
import queue
q = queue.Queue()
for n in (3, 1, 2): q.put(n)
print([q.get() for _ in range(3)])
pq = queue.PriorityQueue()
for n in (3, 1, 2): pq.put(n)
print([pq.get() for _ in range(3)])
try:
    q.get_nowait()
except queue.Empty:
    print("empty")
```

```text
[3, 1, 2]
[1, 2, 3]
empty
```

---

## 2. Why does it exist?
It does the locking for you, so producers and consumers can share it without races.

---

## 4. How does it work?
Use `put(item)`, `get(timeout=...)`, `task_done()` and `join()`. `maxsize` makes a bounded queue that blocks producers (back-pressure). It's for threads; processes use `multiprocessing.Queue`.
> 💡 **Tip:** a bounded queue stops a fast producer from exhausting memory.

---

## 8. Common mistakes
### Mistake 1: Using it between processes
Use `multiprocessing.Queue`.

---

## 10. Related concepts
- Thread Safety
- Scheduling
- Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
