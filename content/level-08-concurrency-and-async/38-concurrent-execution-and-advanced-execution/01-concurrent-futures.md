---
title: "concurrent.futures"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**`concurrent.futures` is a high-level module that runs callables in a pool of threads or processes and returns `Future` objects.**

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(max_workers=2) as ex:
    f = ex.submit(pow, 2, 10)
    print(f.result())
```

```text
1024
```

---

## 2. Why does it exist?
You write the same code for threads and processes and let the executor handle workers, queues and results, instead of juggling `Thread`/`Process` objects yourself.

---

## 4. How does it work?
It provides `ThreadPoolExecutor`, `ProcessPoolExecutor`, and helpers `as_completed` and `wait`. The `with` block shuts the pool down and waits for jobs.
> 🧠 **Remember:** submit work, get a Future, ask the Future for the result.

---

## 8. Common mistakes
### Mistake 1: Not leaving the `with` block (or calling `shutdown`)
Worker threads may keep the program alive.

---

## 10. Related concepts
- Executors
- Futures
- submit()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
