---
title: "asyncio"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`asyncio` runs many I/O-bound tasks concurrently on one thread using `async`/`await`.**

```python
import asyncio
async def fetch(name, delay):
    await asyncio.sleep(delay)
    return name.upper()
async def main():
    print(await asyncio.gather(fetch("a", 0.02), fetch("b", 0.01)))
    async with asyncio.TaskGroup() as tg:
        t = tg.create_task(fetch("c", 0))
    print(t.result())
asyncio.run(main())
```

```text
['A', 'B']
C
```

---

## 2. Why does it exist?
Perfect for thousands of network connections. A coroutine yields control at each `await`, letting others run.

---

## 4. How does it work?
Never block inside a coroutine: use `await asyncio.sleep` (not `time.sleep`) and `asyncio.to_thread` for blocking code.
> ⚠️ **Watch out:** one blocking call freezes every task.

---

## 8. Common mistakes
### Mistake 1: Using `time.sleep` in a coroutine
It blocks the whole event loop.

---

## 10. Related concepts
- Asynchronous Programming
- threading
- concurrent.futures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
