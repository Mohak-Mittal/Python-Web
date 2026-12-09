---
title: "asyncio.run()"
type: python-function
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.run(coro)` creates an event loop, runs the coroutine to completion, and closes the loop.**

```python
import asyncio

async def main():
    await asyncio.sleep(0)
    return "finished"

print(asyncio.run(main()))
```

```text
finished
```

---

## 2. Why does it exist?
It is the standard entry point: one call at the top of your program.

---

## 6. Parameters and return values
### Parameters and returns
- `coro`: the main coroutine.
- `debug`: optional debug mode.
- Returns the coroutine's result.
> 💡 **Tip:** call it only once, from synchronous code.

---

## 8. Common mistakes
### Mistake 1: Calling it from inside `async` code or Jupyter
There's already a loop; use `await main()`.

---

## 10. Related concepts
- Event Loops
- create_task()
- asyncio

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
