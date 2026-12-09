---
title: "Async Semaphores"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.Semaphore(n)` lets at most `n` tasks run a section at once.**

```python
import asyncio

async def main():
    sem = asyncio.Semaphore(2)
    active = 0
    peak = 0
    async def job():
        nonlocal active, peak
        async with sem:
            active += 1
            peak = max(peak, active)
            await asyncio.sleep(0.01)
            active -= 1

    await asyncio.gather(*(job() for _ in range(6)))
    print(peak)

asyncio.run(main())
```

```text
2
```

---

## 2. Why does it exist?
Perfect for limiting concurrent requests: 1000 URLs but only 10 at a time.

---

## 4. How does it work?
Use `async with sem:` so it's always released. `BoundedSemaphore` protects against extra releases.
> 🎯 **Real world:** polite web crawlers and rate-limited APIs.

---

## 8. Common mistakes
### Mistake 1: Starting thousands of tasks with no limit
Use a semaphore or a bounded queue.

---

## 10. Related concepts
- Async Locks
- Async Synchronization
- Async Queues

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
