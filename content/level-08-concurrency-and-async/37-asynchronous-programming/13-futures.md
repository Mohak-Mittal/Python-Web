---
title: "Futures"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**An asyncio `Future` is a low-level placeholder for a result that will be set later.**

```python
import asyncio

async def main():
    loop = asyncio.get_running_loop()
    fut = loop.create_future()
    loop.call_soon(fut.set_result, "ready")
    print(await fut)

asyncio.run(main())
```

```text
ready
```

---

## 2. Why does it exist?
Tasks are built on Futures. You rarely create them yourself, except to bridge callback-style code into `await`.

---

## 4. How does it work?
Methods: `set_result`, `set_exception`, `result()`, `done()`, `cancel()`, `add_done_callback`. Don't confuse with `concurrent.futures.Future`, which is thread-based.
> 💡 **Tip:** use a Future to turn a callback API into something you can `await`.

---

## 8. Common mistakes
### Mistake 1: Mixing the two Future types
asyncio futures are not thread-safe.

---

## 10. Related concepts
- Tasks
- Awaitables
- Callbacks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
