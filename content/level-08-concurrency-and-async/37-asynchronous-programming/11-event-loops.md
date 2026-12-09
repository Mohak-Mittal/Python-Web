---
title: "Event Loops"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**The event loop is the scheduler that runs coroutines, switching between them whenever one awaits.**

```python
import asyncio

async def main():
    loop = asyncio.get_running_loop()
    print(type(loop).__name__ != "", loop.is_running())

asyncio.run(main())
```

```text
True True
```

---

## 2. Why does it exist?
It keeps a list of ready tasks, runs each until it awaits, then picks the next, while watching sockets and timers for events.

---

## 4. How does it work?
One loop runs on one thread. `asyncio.run()` creates it, runs your main coroutine and closes it. Use `loop.call_later` and `run_in_executor` for callbacks and blocking work.
> 🧠 **Remember:** one thread, one loop, many tasks taking turns.

---

## 8. Common mistakes
### Mistake 1: Blocking the loop
Everything else stops while it's blocked.

---

## 10. Related concepts
- Tasks
- asyncio.run()
- Blocking Operations

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
