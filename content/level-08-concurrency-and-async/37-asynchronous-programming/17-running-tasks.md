---
title: "Running Tasks"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Running tasks means letting the event loop execute them, usually by awaiting them or using `gather`/`TaskGroup`.**

```python
import asyncio

async def job(n):
    await asyncio.sleep(0.01)
    return n * n

async def main():
    results = await asyncio.gather(*(job(i) for i in range(4)))
    print(results)

asyncio.run(main())
```

```text
[0, 1, 4, 9]
```

---

## 2. Why does it exist?
A task only makes progress while the loop runs; if `main` returns, unfinished tasks are cancelled.

---

## 4. How does it work?
Await tasks (or use `gather`, `wait`, `TaskGroup`) to collect results and see their exceptions.
> ⚠️ **Watch out:** when `asyncio.run` ends, leftover tasks are cancelled.

---

## 8. Common mistakes
### Mistake 1: Returning from `main` before tasks finish
Await them first.

---

## 10. Related concepts
- gather()
- wait()
- TaskGroup

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
