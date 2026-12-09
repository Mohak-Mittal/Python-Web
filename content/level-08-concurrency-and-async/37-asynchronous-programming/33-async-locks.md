---
title: "Async Locks"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.Lock` makes tasks take turns on a shared resource; use `async with lock:`.**

```python
import asyncio

async def main():
    lock = asyncio.Lock()
    total = 0
    async def add():
        nonlocal total
        async with lock:
            current = total
            await asyncio.sleep(0)      # another task could run here
            total = current + 1

    await asyncio.gather(*(add() for _ in range(5)))
    print(total)

asyncio.run(main())
```

```text
5
```

---

## 2. Why does it exist?
Tasks only switch at `await`, so you need a lock only when a critical section contains an `await`.

---

## 4. How does it work?
It is not thread-safe, and not reentrant. Don't hold it while waiting on something slow.
> 🧠 **Remember:** no `await` inside = no race (in one loop).

---

## 8. Common mistakes
### Mistake 1: Using `threading.Lock` in coroutines
It blocks the loop; use `asyncio.Lock`.

---

## 10. Related concepts
- Async Semaphores
- Async Events
- Async Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
