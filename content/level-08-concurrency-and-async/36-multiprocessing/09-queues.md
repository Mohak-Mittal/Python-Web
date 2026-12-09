---
title: "Queues"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`multiprocessing.Queue` is a safe, shared FIFO for passing objects between processes.**

```python
from multiprocessing import Process, Queue

def producer(q):
    for i in range(3): q.put(i)
    q.put(None)

if __name__ == "__main__":
    q = Queue()
    p = Process(target=producer, args=(q,))
    p.start()
    while (item := q.get()) is not None:
        print(item)
    p.join()
```

---

## 2. Why does it exist?
Many producers and consumers can share it without extra locks. It's the usual choice for work distribution.

---

## 4. How does it work?
It uses a pipe and a background feeder thread. `get(timeout=...)` raises `queue.Empty`. A `JoinableQueue` adds `task_done()` and `join()`.
> 💡 **Tip:** send a sentinel (`None`) per consumer to say "no more work".

---

## 8. Common mistakes
### Mistake 1: Using `queue.Queue` between processes
It is thread-only; use `multiprocessing.Queue`.

---

## 10. Related concepts
- Pipes
- Process Pools
- Inter-Process Communication

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
