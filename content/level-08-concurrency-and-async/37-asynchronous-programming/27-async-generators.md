---
title: "Async Generators"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**An async generator is an `async def` function that uses `yield`, producing values with awaits in between.**

```python
import asyncio

async def countdown(n):
    while n > 0:
        await asyncio.sleep(0)
        yield n
        n -= 1

async def main():
    print([x async for x in countdown(3)])

asyncio.run(main())
```

```text
[3, 2, 1]
```

---

## 2. Why does it exist?
It's the easy way to write an async iterator: no classes, just `yield`.

---

## 4. How does it work?
Close them with `aclose()` (or let `async for` finish). `contextlib.aclosing` makes cleanup reliable if you break early.
> 💡 **Tip:** wrap early-exit loops with `async with aclosing(gen)`.

---

## 8. Common mistakes
### Mistake 1: Using `return value` inside an async generator
It's a `SyntaxError` (bare `return` is fine).

---

## 10. Related concepts
- Async Iterators
- async for
- Generators

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
