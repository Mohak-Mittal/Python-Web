---
title: "Thread Pools"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A thread pool keeps a fixed set of worker threads that take jobs from a queue and are reused.**

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(max_workers=3) as pool:
    print(list(pool.map(lambda n: n * n, range(6))))
```

```text
[0, 1, 4, 9, 16, 25]
```

---

## 2. Why does it exist?
Creating a thread per job is wasteful and can overwhelm the system. A pool caps the number of threads and reuses them.

---

## 4. How does it work?
`concurrent.futures.ThreadPoolExecutor` is the standard tool: `submit` for one job, `map` for many. Leaving the `with` block waits for all jobs.
> 💡 **Tip:** choose `max_workers` based on how long jobs wait, not core count, for I/O work.

---

## 8. Common mistakes
### Mistake 1: Unbounded thread creation
A thousand threads can be slower than ten reused ones.

---

## 10. Related concepts
- ThreadPoolExecutor
- Synchronization
- Multithreading

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
