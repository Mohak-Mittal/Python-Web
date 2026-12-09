---
title: "Asynchronous Programming"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Asynchronous programming lets a program start a slow operation and do other work while it waits for the result.**

```python
import asyncio

async def task(name):
    await asyncio.sleep(0.02)
    return name

async def main():
    print(await asyncio.gather(task("a"), task("b"), task("c")))

asyncio.run(main())
```

```text
['a', 'b', 'c']
```

---

## 2. Why does it exist?
Like a waiter taking other tables' orders while the kitchen cooks. The three waits overlap, so the total is about 0.02 s, not 0.06 s.

---

## 4. How does it work?
In Python this is built on `async`/`await` and the `asyncio` event loop. It runs on a single thread, switching tasks only at `await` points.
> 💡 **Tip:** async shines with many slow I/O waits (sockets, HTTP, databases).

---

## 8. Common mistakes
### Mistake 1: Expecting speed-up for CPU work
One thread still computes one thing at a time.

---

## 10. Related concepts
- Event Loops
- Coroutines
- Async I/O

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
