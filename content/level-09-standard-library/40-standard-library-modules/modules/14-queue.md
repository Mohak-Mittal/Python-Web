---
title: "queue"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`queue` provides thread-safe FIFO, LIFO and priority queues.**

```python
import queue
q = queue.Queue(maxsize=2)
q.put("a"); q.put("b")
print(q.full(), q.get(), q.qsize())
lifo = queue.LifoQueue(); lifo.put(1); lifo.put(2)
print(lifo.get())
try:
    queue.Queue().get_nowait()
except queue.Empty:
    print("empty")
```

```text
True a 1
2
empty
```

---

## 2. Why does it exist?
Threads can share it with no extra locks. A bounded queue slows fast producers (back-pressure).

---

## 4. How does it work?
Use `put`, `get`, `task_done`, `join`. For processes use `multiprocessing.Queue`; for tasks use `asyncio.Queue`.
> 🧠 **Remember:** thread-safe queue = `queue`; process-safe = `multiprocessing`; async = `asyncio`.

---

## 8. Common mistakes
### Mistake 1: Using `queue.Queue` between processes
It only works within one process.

---

## 10. Related concepts
- collections
- threading
- heapq

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
