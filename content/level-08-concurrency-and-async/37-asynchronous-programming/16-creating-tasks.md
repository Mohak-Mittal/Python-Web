---
title: "Creating Tasks"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Create tasks with `asyncio.create_task(coro)` (or `TaskGroup.create_task`) to start coroutines running concurrently.**

```python
import asyncio

async def job(n):
    await asyncio.sleep(0)
    return n

async def main():
    tasks = [asyncio.create_task(job(i)) for i in range(3)]
    print([await t for t in tasks])

asyncio.run(main())
```

```text
[0, 1, 2]
```

---

## 2. Why does it exist?
Once created, the task starts at the next `await` point of the caller. All of them then make progress together.

---

## 4. How does it work?
Give tasks names (`name=`) for debugging. In 3.11+, prefer `TaskGroup`, which waits for them and cleans up on errors.
> 💡 **Tip:** create all tasks first, then await them.

---

## 8. Common mistakes
### Mistake 1: Creating a task and never awaiting it
Errors vanish and it may not finish before the program ends.

---

## 10. Related concepts
- create_task()
- TaskGroup
- gather()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
