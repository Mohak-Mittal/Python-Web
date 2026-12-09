---
title: "as_completed()"
type: python-function
level: 8
topic: 38
tags: []
---

## 1. What is it?
**`as_completed(futures)` yields each Future as soon as it finishes, in completion order.**

```python
from concurrent.futures import ThreadPoolExecutor, as_completed
import time

def job(n):
    time.sleep(0.1 * (3 - n))
    return n

with ThreadPoolExecutor(3) as ex:
    futs = [ex.submit(job, n) for n in (0, 1, 2)]
    print([f.result() for f in as_completed(futs)])
```

```text
[2, 1, 0]
```

---

## 2. Why does it exist?
Handle fast results first instead of waiting for the slowest in submit order. Great for progress bars and early exits.

---

## 4. How does it work?
It takes an iterable of futures and an optional `timeout`; a `TimeoutError` is raised if some aren't done in time. Map futures back to inputs with a dict `{future: input}`.
> 💡 **Tip:** `futures = {ex.submit(f, x): x for x in data}` lets you know which input each result belongs to.

---

## 8. Common mistakes
### Mistake 1: Expecting results in submit order
Use `map` for ordered results.

---

## 10. Related concepts
- wait()
- map()
- Futures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
