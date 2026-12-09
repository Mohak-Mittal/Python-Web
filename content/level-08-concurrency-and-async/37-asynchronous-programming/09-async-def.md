---
title: "async def"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`async def` defines a coroutine function; calling it returns a coroutine object instead of running the body.**

```python
import asyncio, inspect

async def hello():
    return "hi"

obj = hello()
print(inspect.iscoroutinefunction(hello), type(obj).__name__)
print(asyncio.run(obj))
```

```text
True coroutine
hi
```

---

## 2. Why does it exist?
The body runs only when something drives it: `await`, `asyncio.run`, or a Task.

---

## 4. How does it work?
Inside it you may use `await`, `async for` and `async with`. A function with `yield` inside `async def` becomes an async generator instead.
> 🧠 **Remember:** `async def` + call = coroutine object, not a result.

---

## 8. Common mistakes
### Mistake 1: `result = hello()` then using `result` as text
It's a coroutine object, not a string.

---

## 10. Related concepts
- Coroutines
- Coroutine Objects
- await

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
