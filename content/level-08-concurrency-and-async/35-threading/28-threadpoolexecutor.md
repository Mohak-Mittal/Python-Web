---
title: "ThreadPoolExecutor"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**`ThreadPoolExecutor` runs functions in a pool of threads and gives back `Future` objects for the results.**

```python
from concurrent.futures import ThreadPoolExecutor, as_completed

def square(n): return n * n

with ThreadPoolExecutor(max_workers=2) as pool:
    futures = [pool.submit(square, n) for n in (2, 3, 4)]
    print(sorted(f.result() for f in as_completed(futures)))
    print(list(pool.map(square, [5, 6])))
```

```text
[4, 9, 16]
[25, 36]
```

---

## 2. Why does it exist?
It hides thread creation, joining and result passing. Exceptions raised in a job are re-raised when you call `future.result()`.

---

## 4. How does it work?
`pool.map` returns results in input order; `as_completed` yields futures as they finish. Use `future.cancel()` for jobs not yet started.
> 🧠 **Remember:** use the `with` block; it joins all workers for you.

---

## 8. Common mistakes
### Mistake 1: Ignoring `future.result()`
Errors stay silent until you ask for the result.

---

## 10. Related concepts
- Thread Pools
- Joining Threads
- Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
