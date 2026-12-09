---
title: "await"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`await` pauses the current coroutine until an awaitable finishes, letting the event loop run other tasks meanwhile.**

```python
import asyncio

async def square(n):
    await asyncio.sleep(0)
    return n * n

async def main():
    a = await square(3)
    b = await square(4)
    print(a + b)

asyncio.run(main())
```

```text
25
```

---

## 2. Why does it exist?
It also gives you the result (or raises the exception) of what you awaited.

---

## 4. How does it work?
You can await coroutines, tasks and futures. Awaiting one after another is sequential; to overlap, use `create_task` or `gather`.
> 💡 **Tip:** two awaits in a row run one after the other; use `gather` to run them together.

---

## 8. Common mistakes
### Mistake 1: Awaiting in a loop and expecting parallelism
Create tasks first, then await them.

---

## 10. Related concepts
- async
- gather()
- Awaitables

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
