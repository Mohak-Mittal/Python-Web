---
title: "Non-Blocking Operations"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**A non-blocking operation returns control right away so other work can run while it completes.**

```python
import asyncio

async def main():
    t = asyncio.create_task(asyncio.sleep(0.05, "slept"))
    print("started, not waiting yet")
    print(await t)

asyncio.run(main())
```

```text
started, not waiting yet
slept
```

---

## 2. Why does it exist?
`await` on an async operation pauses only this coroutine, not the thread. The loop uses the time to run others.

---

## 4. How does it work?
Async libraries use the operating system's readiness notifications (`select`/`epoll`) to learn when data is ready, instead of waiting inside a call.
> 🧠 **Remember:** non-blocking = "tell me when it's ready", not "I'll stand here until it is".

---

## 8. Common mistakes
### Mistake 1: Mixing a blocking library into async code
Use an async version or a thread.

---

## 10. Related concepts
- Blocking Operations
- Async I/O
- Event Loops

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
