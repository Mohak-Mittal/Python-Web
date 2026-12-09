---
title: "Async Iterators"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**An async iterator produces values one at a time and may `await` between them; you consume it with `async for`.**

```python
import asyncio

class Ticker:
    def __init__(self, n): self.i, self.n = 0, n
    def __aiter__(self): return self
    async def __anext__(self):
        if self.i >= self.n:
            raise StopAsyncIteration
        self.i += 1
        await asyncio.sleep(0)
        return self.i

async def main():
    async for x in Ticker(3):
        print(x)

asyncio.run(main())
```

```text
1
2
3
```

---

## 2. Why does it exist?
Great for streams where each item arrives later: messages from a socket, pages from an API.

---

## 4. How does it work?
It needs `__aiter__` and an async `__anext__`; the end is signalled with `StopAsyncIteration`.
> 🧠 **Remember:** `__aiter__`/`__anext__` mirror `__iter__`/`__next__`.

---

## 8. Common mistakes
### Mistake 1: Using a plain `for` on an async iterator
It raises `TypeError`; use `async for`.

---

## 10. Related concepts
- async for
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
