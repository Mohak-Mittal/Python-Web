---
title: "async"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`async` marks a function, loop or `with` as asynchronous, so it can use `await` and cooperate with the event loop.**

```python
import asyncio

async def f():          # async function
    return 1

async def main():
    async with asyncio.Lock():          # async with
        print(await f())

asyncio.run(main())
```

```text
1
```

---

## 2. Why does it exist?
`async def` makes a coroutine function. `async for` and `async with` are the async versions of loops and context managers.

---

## 4. How does it work?
`async` alone doesn't make code concurrent; you still need `await` and an event loop. Outside `async def`, `await` is a `SyntaxError`.
> ⚠️ **Watch out:** an `async def` function with no `await` inside runs without ever yielding.

---

## 8. Common mistakes
### Mistake 1: Using `await` in a normal function
It is a `SyntaxError`.

---

## 10. Related concepts
- await
- async def
- Coroutines

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
