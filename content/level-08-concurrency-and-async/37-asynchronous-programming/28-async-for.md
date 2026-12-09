---
title: "async for"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`async for` loops over an async iterator, awaiting each next item.**

```python
import asyncio

async def numbers():
    for i in range(3):
        await asyncio.sleep(0)
        yield i

async def main():
    async for n in numbers():
        print(n)

asyncio.run(main())
```

```text
0
1
2
```

---

## 2. Why does it exist?
Between items, the loop can run other tasks, so waiting for the next message doesn't freeze your program.

---

## 4. How does it work?
It only works inside `async def`. Items are fetched one by one; to get several at once, wrap each in a task.
> ⚠️ **Watch out:** the loop is sequential; `async for` alone doesn't make items arrive in parallel.

---

## 8. Common mistakes
### Mistake 1: Expecting concurrency from the loop itself
It processes one item at a time.

---

## 10. Related concepts
- Async Iterators
- Async Generators
- Async Comprehensions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
