---
title: "Tasks"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**A Task wraps a coroutine and schedules it on the event loop to run concurrently.**

```python
import asyncio

async def work(n):
    await asyncio.sleep(0)
    return n * 2

async def main():
    t = asyncio.create_task(work(21))
    print(type(t).__name__, await t)

asyncio.run(main())
```

```text
Task 42
```

---

## 2. Why does it exist?
Wrapping gets the coroutine going in the background right away; you can await it later, cancel it, or add callbacks.

---

## 4. How does it work?
A Task is a kind of Future. Keep a reference to every task you create, or it may be garbage-collected mid-run.
> ⚠️ **Watch out:** a "fire and forget" task with no reference can disappear.

---

## 8. Common mistakes
### Mistake 1: Dropping the task reference
Store tasks in a set or use a `TaskGroup`.

---

## 10. Related concepts
- Creating Tasks
- create_task()
- Futures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
