---
title: "Timeouts"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.timeout(seconds)` (3.11+) cancels the code inside its block if it takes too long.**

```python
import asyncio

async def main():
    try:
        async with asyncio.timeout(0.02):
            await asyncio.sleep(1)
    except TimeoutError:
        print("too slow")

asyncio.run(main())
```

```text
too slow
```

---

## 2. Why does it exist?
Network code should never wait forever. A timeout keeps one slow server from hanging your program.

---

## 4. How does it work?
Older code uses `asyncio.wait_for(coro, timeout)`, which raises `asyncio.TimeoutError` (the same as `TimeoutError` since 3.11). The timed-out work is cancelled.
> 💡 **Tip:** put a timeout around every network call.

---

## 8. Common mistakes
### Mistake 1: No timeout on network calls
A dead server hangs your task forever.

---

## 10. Related concepts
- Task Cancellation
- sleep()
- Async Exceptions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
