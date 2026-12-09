---
title: "Awaitables"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**An awaitable is anything you can use after `await`: a coroutine, a Task or a Future.**

```python
import asyncio, inspect

async def f(): return 1

async def main():
    t = asyncio.create_task(f())
    print(inspect.isawaitable(f()), inspect.isawaitable(t), inspect.isawaitable(5))
    await t

asyncio.run(main())
```

```text
True True False
```

---

## 2. Why does it exist?
Anything with an `__await__` method is awaitable, so you can make your own.

---

## 4. How does it work?
Passing the wrong object to `await` raises `TypeError: object int can't be used in 'await' expression`.
> 🧠 **Remember:** coroutine, Task, Future: all awaitable.

---

## 8. Common mistakes
### Mistake 1: Awaiting a plain value
Only awaitables work.

---

## 10. Related concepts
- Coroutine Objects
- Tasks
- Futures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
