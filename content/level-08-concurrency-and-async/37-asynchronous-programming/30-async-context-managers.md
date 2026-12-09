---
title: "Async Context Managers"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**An async context manager defines `__aenter__` and `__aexit__` so `async with` can await its setup and cleanup.**

```python
import asyncio
from contextlib import asynccontextmanager

@asynccontextmanager
async def session(name):
    print("start", name)
    try:
        yield name.upper()
    finally:
        print("end", name)

async def main():
    async with session("db") as s:
        print(s)

asyncio.run(main())
```

```text
start db
DB
end db
```

---

## 2. Why does it exist?
`@asynccontextmanager` turns an async generator into one with a single `yield`, just like `@contextmanager`.

---

## 4. How does it work?
Use `try/finally` around the `yield` so cleanup always runs, even on errors or cancellation.
> 🧠 **Remember:** same shape as sync context managers, with `await` allowed.

---

## 8. Common mistakes
### Mistake 1: Forgetting `try/finally` around `yield`
Cleanup is skipped when an exception is thrown in.

---

## 10. Related concepts
- async with
- Async Resource Management
- Context Managers

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
