---
title: "@asynccontextmanager"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**`@asynccontextmanager` is the async twin of `@contextmanager`, for use with `async with`.**

```python
import asyncio
from contextlib import asynccontextmanager

@asynccontextmanager
async def session():
    print("open")
    try:
        yield "conn"
    finally:
        print("close")

async def main():
    async with session() as c:
        print("using", c)

asyncio.run(main())
```

```text
open
using conn
close
```

---

## 2. Why does it exist?
Async resources (network connections, DB pools) need `await` in setup and teardown, which sync `with` can't do.

---

## 4. How does it work?
The decorated function must be an `async def` generator with one `yield`. Use `async with`, never plain `with`.

---

## 8. Common mistakes
### Mistake 1: Using plain `with` on it
Raises `TypeError` about missing `__enter__`.

---

## 10. Related concepts
- `@contextmanager`
- Asynchronous Programming
- `async with`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
