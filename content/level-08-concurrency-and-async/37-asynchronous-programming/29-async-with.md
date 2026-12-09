---
title: "async with"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`async with` enters and exits an async context manager, awaiting its setup and cleanup.**

```python
import asyncio

class Conn:
    async def __aenter__(self):
        print("open")
        return self
    async def __aexit__(self, *exc):
        print("close")

async def main():
    async with Conn():
        print("using")

asyncio.run(main())
```

```text
open
using
close
```

---

## 2. Why does it exist?
Opening and closing connections often involves waiting; `async with` lets those waits be awaited without blocking.

---

## 4. How does it work?
Needs `__aenter__` and `__aexit__`, or `@contextlib.asynccontextmanager`. Many async libraries (locks, sessions, tasks groups) are used this way.
> 💡 **Tip:** use it for connections, sessions, locks and timeouts.

---

## 8. Common mistakes
### Mistake 1: Using `with` on an async context manager
It raises an error; use `async with`.

---

## 10. Related concepts
- Async Context Managers
- Async Resource Management
- Async Locks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
