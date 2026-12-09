---
title: "Async Comprehensions"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Async comprehensions build lists, sets or dicts from async iterables, with `async for` (and optional `await`) inside.**

```python
import asyncio

async def gen():
    for i in range(4):
        await asyncio.sleep(0)
        yield i

async def double(x):
    await asyncio.sleep(0)
    return x * 2

async def main():
    print([x async for x in gen()])
    print([await double(x) for x in range(3)])

asyncio.run(main())
```

```text
[0, 1, 2, 3]
[0, 2, 4]
```

---

## 2. Why does it exist?
They keep simple loops short. They work only inside `async def`.

---

## 4. How does it work?
`[await f(x) for x in data]` awaits one item at a time (sequential). For concurrency use `gather`.
> ⚠️ **Watch out:** an `await` in a comprehension doesn't run the calls together.

---

## 8. Common mistakes
### Mistake 1: Expecting speed from `[await f(x) for x in xs]`
Use `await asyncio.gather(*(f(x) for x in xs))`.

---

## 10. Related concepts
- async for
- Async Generators
- gather()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
