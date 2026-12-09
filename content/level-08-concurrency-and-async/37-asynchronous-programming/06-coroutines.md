---
title: "Coroutines"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**A coroutine is a function defined with `async def` that can pause at `await` and resume later.**

```python
import asyncio

async def greet(name):
    await asyncio.sleep(0)
    return "Hi " + name

print(asyncio.run(greet("Ada")))
```

```text
Hi Ada
```

---

## 2. Why does it exist?
Calling it doesn't run it: it returns a coroutine object that the event loop (or an `await`) must drive.

---

## 4. How does it work?
Coroutines are cooperative: they only switch tasks at `await`. A coroutine that never awaits never lets others run.
> 🧠 **Remember:** call creates; `await` or `asyncio.run` executes.

---

## 8. Common mistakes
### Mistake 1: Calling a coroutine without `await`
Python warns "coroutine was never awaited".

---

## 10. Related concepts
- async def
- await
- Coroutine Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
