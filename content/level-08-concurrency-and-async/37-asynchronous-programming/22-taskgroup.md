---
title: "TaskGroup"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.TaskGroup` (3.11+) runs tasks together and waits for all of them; if one fails, the others are cancelled.**

```python
import asyncio

async def job(n):
    await asyncio.sleep(0.01)
    return n * n

async def main():
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(job(i)) for i in range(4)]
    print([t.result() for t in tasks])

asyncio.run(main())
```

```text
[0, 1, 4, 9]
```

---

## 2. Why does it exist?
It gives "structured concurrency": no task outlives its block, and no error goes unnoticed.

---

## 4. How does it work?
If tasks fail, the group raises an `ExceptionGroup`; catch them with `except*`. Leaving the `async with` block waits for every task.
> 💡 **Tip:** prefer `TaskGroup` over bare `create_task` and `gather` in new code.

---

## 8. Common mistakes
### Mistake 1: Using `except Exception` for group errors
Use `except*` to handle the grouped exceptions.

---

## 10. Related concepts
- gather()
- Task Cancellation
- Async Exceptions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
