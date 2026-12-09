---
title: "Blocking Code in Threads"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.to_thread(func, *args)` (3.9+) runs blocking code in a worker thread so the event loop stays responsive.**

```python
import asyncio, time

def slow_read():
    time.sleep(0.02)
    return "data"

async def main():
    print(await asyncio.to_thread(slow_read))

asyncio.run(main())
```

```text
data
```

---

## 2. Why does it exist?
Use it for libraries that have no async version: file reads, `requests`, database drivers.

---

## 4. How does it work?
For custom pools use `loop.run_in_executor`. CPU-heavy work should go to a process pool, because threads still share the GIL.
> 💡 **Tip:** `to_thread` is the quickest bridge from sync code to async.

---

## 8. Common mistakes
### Mistake 1: Calling the blocking function directly
It freezes the loop; wrap it in `to_thread`.

---

## 10. Related concepts
- Blocking Operations
- ThreadPoolExecutor
- Async I/O

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
