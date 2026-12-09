---
title: "Context Variables"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`contextvars.ContextVar` holds a value that is separate for each asyncio task (and thread), like thread-locals that work with async.**

```python
import asyncio, contextvars

request_id = contextvars.ContextVar("request_id", default="none")

async def handler(n):
    request_id.set(f"req-{n}")
    await asyncio.sleep(0)
    return request_id.get()

async def main():
    print(await asyncio.gather(handler(1), handler(2)))
    print(request_id.get())

asyncio.run(main())
```

```text
['req-1', 'req-2']
none
```

---

## 2. Why does it exist?
Great for request ids in logs or per-request settings, without passing them everywhere. Each task gets a copy of the context when created.

---

## 4. How does it work?
`set()` returns a token you can pass to `reset()`. Changes in a task don't leak into others or back to the caller.
> 💡 **Tip:** use `ContextVar` instead of `threading.local` in async code.

---

## 8. Common mistakes
### Mistake 1: Using `threading.local` in async code
All tasks share one thread, so they share its value.

---

## 10. Related concepts
- Thread-Local Storage
- Tasks
- Async Resource Management

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
