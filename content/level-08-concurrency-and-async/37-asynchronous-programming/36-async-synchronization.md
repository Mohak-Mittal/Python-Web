---
title: "Async Synchronization"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Async synchronization tools (`Lock`, `Semaphore`, `Event`, `Condition`, `Barrier`, `Queue`) coordinate tasks without blocking the loop.**

```python
import asyncio
print([n for n in ("Lock", "Semaphore", "Event", "Condition", "Barrier", "Queue") if hasattr(asyncio, n)])
```

```text
['Lock', 'Semaphore', 'Event', 'Condition', 'Barrier', 'Queue']
```

---

## 2. Why does it exist?
They mirror the `threading` versions, but waiting is done with `await`, so other tasks keep running.

---

## 4. How does it work?
They're for tasks in one event loop only (not thread-safe). `asyncio.Barrier` arrived in 3.11. Prefer queues and task groups for coordination where possible.
> 🧠 **Remember:** same ideas as threads, but you `await` instead of block.

---

## 8. Common mistakes
### Mistake 1: Sharing asyncio primitives across threads
They aren't thread-safe.

---

## 10. Related concepts
- Async Locks
- Async Queues
- Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
