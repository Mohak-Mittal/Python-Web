---
title: "concurrent.futures"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`concurrent.futures` offers one interface, `ThreadPoolExecutor` and `ProcessPoolExecutor`, for running jobs in pools.**

```python
from concurrent.futures import ThreadPoolExecutor, as_completed
def cube(n): return n ** 3
with ThreadPoolExecutor(max_workers=3) as ex:
    futs = {ex.submit(cube, n): n for n in (1, 2, 3)}
    print(sorted((futs[f], f.result()) for f in as_completed(futs)))
    print(list(ex.map(cube, [4, 5])))
```

```text
[(1, 1), (2, 8), (3, 27)]
[64, 125]
```

---

## 2. Why does it exist?
Switch between threads (I/O) and processes (CPU) by changing one class name. `submit` returns a `Future`; `map` returns results in order.

---

## 4. How does it work?
Exceptions surface when you call `future.result()`. The `with` block waits for all jobs to finish.
> 💡 **Tip:** use threads for waiting, processes for calculating.

---

## 8. Common mistakes
### Mistake 1: Never reading `result()`
Errors in jobs stay hidden.

---

## 10. Related concepts
- concurrent.futures
- threading
- multiprocessing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
