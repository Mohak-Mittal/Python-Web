---
title: "Futures"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**A `Future` is a placeholder for a result that a job will produce later.**

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor() as ex:
    f = ex.submit(sum, [1, 2, 3])
    print(f.result(), f.done(), f.cancelled(), f.exception())
```

```text
6 True False None
```

---

## 2. Why does it exist?
You get one immediately from `submit`, then check on it, wait for it, or cancel it. Exceptions in the job are stored in the Future and re-raised by `result()`.

---

## 4. How does it work?
Methods: `result(timeout)`, `exception()`, `done()`, `running()`, `cancel()`, `add_done_callback(fn)`. A job already running can't be cancelled.
> 🧠 **Remember:** a Future is a promise: "the answer will be here later".

---

## 8. Common mistakes
### Mistake 1: Never calling `result()` or `exception()`
Errors in jobs are silently lost.

---

## 10. Related concepts
- submit()
- Callbacks
- as_completed()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
