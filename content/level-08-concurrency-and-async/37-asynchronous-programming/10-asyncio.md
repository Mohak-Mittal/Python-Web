---
title: "asyncio"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio` is the standard-library framework for running asynchronous code with an event loop.**

```python
import asyncio
print([n for n in ("run", "gather", "create_task", "sleep", "Queue", "Lock", "TaskGroup", "timeout") if hasattr(asyncio, n)])
```

```text
['run', 'gather', 'create_task', 'sleep', 'Queue', 'Lock', 'TaskGroup', 'timeout']
```

---

## 2. Why does it exist?
It provides the event loop, tasks, synchronization tools, streams and subprocess support, so you can write concurrent network code with plain `async`/`await`.

---

## 4. How does it work?
Start with `asyncio.run(main())`. Most newer code uses `TaskGroup` (3.11+) and `asyncio.timeout` (3.11+).
> 💡 **Tip:** `asyncio.run` should be called once, at the top level.

---

## 8. Common mistakes
### Mistake 1: Calling `asyncio.run` inside a running loop
It raises `RuntimeError`; `await` instead.

---

## 10. Related concepts
- Event Loops
- asyncio.run()
- Tasks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
