---
title: "gather()"
type: python-function
level: 8
topic: 37
tags: []
---

## 1. What is it?
**`asyncio.gather(*aws)` runs awaitables concurrently and returns their results in the order given.**

```python
import asyncio

async def job(n, delay):
    await asyncio.sleep(delay)
    return n

async def main():
    print(await asyncio.gather(job(1, 0.03), job(2, 0.01), job(3, 0.02)))
    async def bad():
        raise ValueError("oops")
    r = await asyncio.gather(job(4, 0), bad(), return_exceptions=True)
    print(r)

asyncio.run(main())
```

```text
[1, 2, 3]
[4, ValueError('oops')]
```

---

## 2. Why does it exist?
Results come back in argument order regardless of which finished first. Total time is about the slowest job.

---

## 4. How does it work?
By default the first exception propagates (other tasks keep running). With `return_exceptions=True`, exceptions are returned as values in the list. `TaskGroup` is the safer modern choice.
> 💡 **Tip:** use `return_exceptions=True` when you want every result, successes and failures.

---

## 8. Common mistakes
### Mistake 1: Assuming failures cancel the others
They don't; use `TaskGroup` for that.

---

## 10. Related concepts
- TaskGroup
- wait()
- create_task()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
