---
title: "Blocking Operations"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**A blocking operation holds up the whole thread until it finishes, such as `time.sleep()` or a plain network read.**

```python
import asyncio, time

async def bad():
    time.sleep(0.05)       # blocks the whole event loop
    return "done"

print(asyncio.run(bad()))
```

```text
done
```

---

## 2. Why does it exist?
In async code, one blocking call freezes every other task, because they share a single thread.

---

## 4. How does it work?
Replace blocking calls with async versions (`await asyncio.sleep`), or move them to a thread with `asyncio.to_thread`. Typical culprits: `time.sleep`, `requests.get`, heavy loops, file reads.
> ⚠️ **Watch out:** a long calculation in a coroutine blocks everything too.

---

## 8. Common mistakes
### Mistake 1: Using `time.sleep` in a coroutine
Use `await asyncio.sleep`.

---

## 10. Related concepts
- Non-Blocking Operations
- Blocking Code in Threads
- Event Loops

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
