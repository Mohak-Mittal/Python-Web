---
title: "wait()"
type: python-function
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.wait(tasks, return_when=...)` waits for tasks and returns the sets of done and pending ones.**

```python
import asyncio

async def job(n):
    await asyncio.sleep(0.01 * n)
    return n

async def main():
    tasks = [asyncio.create_task(job(n)) for n in (1, 2, 3)]
    done, pending = await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)
    print(len(done), len(pending))
    for t in pending: t.cancel()

asyncio.run(main())
```

```text
1 2
```

---

## 2. Why does it exist?
Use it when you want to react as soon as the first finishes, or to wait with a timeout, then decide what to do with the rest.

---

## 4. How does it work?
Since 3.11 you must pass tasks (not bare coroutines). `return_when` is `FIRST_COMPLETED`, `FIRST_EXCEPTION` or `ALL_COMPLETED`. Unlike `gather`, it doesn't give results; read them from the tasks.
> 🧠 **Remember:** `wait` = sets of tasks; `gather` = list of results.

---

## 8. Common mistakes
### Mistake 1: Passing coroutines directly
Wrap them with `create_task` first.

---

## 10. Related concepts
- gather()
- as_completed()
- TaskGroup

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
