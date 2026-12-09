---
title: "Task Cancellation"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`task.cancel()` asks a task to stop by raising `CancelledError` inside it at its next `await`.**

```python
import asyncio

async def worker():
    try:
        await asyncio.sleep(10)
    except asyncio.CancelledError:
        print("cleaning up")
        raise

async def main():
    t = asyncio.create_task(worker())
    await asyncio.sleep(0)
    t.cancel()
    try:
        await t
    except asyncio.CancelledError:
        print("cancelled:", t.cancelled())

asyncio.run(main())
```

```text
cleaning up
cancelled: True
```

---

## 2. Why does it exist?
It's cooperative: the task stops at an `await`. Use `try/finally` for cleanup.

---

## 4. How does it work?
Always re-raise `CancelledError` after cleanup; swallowing it breaks `TaskGroup` and timeouts. Await the cancelled task to be sure it finished.
> ⚠️ **Watch out:** catching `CancelledError` and not re-raising makes the task uncancellable.

---

## 8. Common mistakes
### Mistake 1: A bare `except:` or `except BaseException:` that eats cancellation
Re-raise it.

---

## 10. Related concepts
- Timeouts
- TaskGroup
- Async Exceptions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
