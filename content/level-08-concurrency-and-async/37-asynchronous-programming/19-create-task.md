---
title: "create_task()"
type: python-function
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.create_task(coro, name=None)` schedules a coroutine as a Task and returns it immediately.**

```python
import asyncio

async def slow(n):
    await asyncio.sleep(0.01)
    return n

async def main():
    t = asyncio.create_task(slow(5), name="five")
    print(t.get_name(), t.done())
    print(await t, t.done())

asyncio.run(main())
```

```text
five False
5 True
```

---

## 2. Why does it exist?
It lets the coroutine run in the background while you continue.

---

## 6. Parameters and return values
### Parameters and returns
- `coro`: a coroutine object.
- `name`: optional label (3.8+).
- Returns the `Task`.
> ⚠️ **Watch out:** it needs a running loop; call it inside `async` code.

---

## 8. Common mistakes
### Mistake 1: `create_task(slow)` without calling it
Pass `slow(5)`, the coroutine object.

---

## 10. Related concepts
- Tasks
- gather()
- TaskGroup

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
