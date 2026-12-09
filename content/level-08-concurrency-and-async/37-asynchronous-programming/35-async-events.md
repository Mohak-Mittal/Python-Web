---
title: "Async Events"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.Event` lets tasks wait until another task sets a flag.**

```python
import asyncio

async def waiter(ev, out):
    await ev.wait()
    out.append("go")

async def main():
    ev, out = asyncio.Event(), []
    t = asyncio.create_task(waiter(ev, out))
    await asyncio.sleep(0)
    ev.set()
    await t
    print(out, ev.is_set())

asyncio.run(main())
```

```text
['go'] True
```

---

## 2. Why does it exist?
Use it as a start signal or a "please stop" message among tasks.

---

## 4. How does it work?
`set()`, `clear()`, `is_set()` and `await wait()`. All waiters wake when it is set.
> 💡 **Tip:** an Event is a clean way to stop worker loops.

---

## 8. Common mistakes
### Mistake 1: Forgetting to `await ev.wait()`
Without `await` it doesn't wait.

---

## 10. Related concepts
- Async Synchronization
- Async Locks
- Events

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
