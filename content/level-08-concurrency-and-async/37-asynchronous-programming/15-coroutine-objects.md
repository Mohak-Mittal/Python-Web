---
title: "Coroutine Objects"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**A coroutine object is what you get when you call an `async def` function; it holds the paused function, ready to be run.**

```python
import asyncio

async def f():
    return "done"

c = f()
print(type(c).__name__)
print(asyncio.run(c))
```

```text
coroutine
done
```

---

## 2. Why does it exist?
It does nothing until awaited or scheduled. Unawaited ones trigger a `RuntimeWarning`.

---

## 4. How does it work?
It supports `send()`, `throw()` and `close()`, like a generator, which is how the event loop drives it step by step.
> 🐍 **Fun fact:** coroutines grew out of generators and `yield from`.

---

## 8. Common mistakes
### Mistake 1: Awaiting the same coroutine object twice
It raises `RuntimeError`; call the function again.

---

## 10. Related concepts
- Coroutines
- async def
- Awaitables

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
