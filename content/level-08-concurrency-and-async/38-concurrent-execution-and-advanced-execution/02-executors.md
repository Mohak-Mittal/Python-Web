---
title: "Executors"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**An executor is an object that accepts jobs and runs them using a managed set of workers.**

```python
from concurrent.futures import ThreadPoolExecutor, Executor
ex = ThreadPoolExecutor(max_workers=1)
print(isinstance(ex, Executor))
print(ex.submit(len, "abcd").result())
ex.shutdown(wait=True)
```

```text
True
4
```

---

## 2. Why does it exist?
All executors share the same interface: `submit`, `map` and `shutdown`. Swap `ThreadPoolExecutor` for `ProcessPoolExecutor` and the rest of your code stays the same.

---

## 4. How does it work?
Use `with` for automatic shutdown. `shutdown(wait=False, cancel_futures=True)` (3.9+) abandons queued jobs.
> 💡 **Tip:** treat executors like files: open with `with`, never forget to close.

---

## 8. Common mistakes
### Mistake 1: Submitting after shutdown
It raises `RuntimeError`.

---

## 10. Related concepts
- concurrent.futures
- submit()
- map()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
