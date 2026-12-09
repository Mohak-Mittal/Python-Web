---
title: "Async Queues"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.Queue` passes items between tasks safely; `await put()` and `await get()` wait when full or empty.**

```python
import asyncio

async def producer(q):
    for i in range(3):
        await q.put(i)
    await q.put(None)

async def consumer(q):
    while (item := await q.get()) is not None:
        print("got", item)

async def main():
    q = asyncio.Queue(maxsize=2)
    await asyncio.gather(producer(q), consumer(q))

asyncio.run(main())
```

```text
got 0
got 1
got 2
```

---

## 2. Why does it exist?
It decouples producers from consumers and gives back-pressure when `maxsize` is set.

---

## 4. How does it work?
Use `task_done()` and `await q.join()` to wait until all items are processed. It's not thread-safe and differs from `queue.Queue`.
> 💡 **Tip:** use a `None` sentinel (one per consumer) to stop workers.

---

## 8. Common mistakes
### Mistake 1: Using `queue.Queue` in async code
Its `get()` blocks the whole loop.

---

## 10. Related concepts
- Async Synchronization
- Async Locks
- queue Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
