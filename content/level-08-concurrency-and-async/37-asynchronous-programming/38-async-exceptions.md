---
title: "Async Exceptions"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Exceptions in coroutines travel to whoever awaits them; in tasks, they're raised when you await the task.**

```python
import asyncio

async def boom():
    raise ValueError("bad")

async def main():
    t = asyncio.create_task(boom())
    try:
        await t
    except ValueError as e:
        print("caught", e)

    r = await asyncio.gather(boom(), asyncio.sleep(0, "ok"), return_exceptions=True)
    print(type(r[0]).__name__, r[1])

asyncio.run(main())
```

```text
caught bad
ValueError ok
```

---

## 2. Why does it exist?
If nobody awaits a failed task, Python logs "Task exception was never retrieved". `TaskGroup` collects failures into an `ExceptionGroup` (use `except*`).

---

## 4. How does it work?
`CancelledError` is special: it derives from `BaseException`, so `except Exception` doesn't catch it, and that's intentional.
> ⚠️ **Watch out:** never swallow `CancelledError` silently.

---

## 8. Common mistakes
### Mistake 1: Never awaiting a task
Its error is lost until garbage collection.

---

## 10. Related concepts
- TaskGroup
- Task Cancellation
- gather()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
