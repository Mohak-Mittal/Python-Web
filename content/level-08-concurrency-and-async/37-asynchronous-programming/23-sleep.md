---
title: "sleep()"
type: python-function
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`await asyncio.sleep(seconds)` pauses only the current coroutine, letting others run.**

```python
import asyncio

async def main():
    await asyncio.sleep(0.01)
    await asyncio.sleep(0)       # just yield to other tasks
    print("woke up")

asyncio.run(main())
```

```text
woke up
```

---

## 2. Why does it exist?
It's the async replacement for `time.sleep`, which would freeze the whole loop. `sleep(0)` is a polite "let others go first".

---

## 4. How does it work?
It can return a value: `await asyncio.sleep(0.1, result="x")`. Cancelling the task wakes it with `CancelledError`.
> ⚠️ **Watch out:** `time.sleep` inside a coroutine blocks every task.

---

## 8. Common mistakes
### Mistake 1: Using `time.sleep` in async code
Always `await asyncio.sleep`.

---

## 10. Related concepts
- Event Loops
- Blocking Operations
- Timeouts

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
