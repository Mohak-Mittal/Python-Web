---
title: "wait()"
type: python-function
level: 8
topic: 38
tags: []
---

## 1. What is it?
**`wait(futures)` blocks until all (or the first, or the first failure) of the futures are done.**

```python
from concurrent.futures import ThreadPoolExecutor, wait, FIRST_COMPLETED, ALL_COMPLETED
with ThreadPoolExecutor(2) as ex:
    futs = [ex.submit(pow, 2, n) for n in range(4)]
    done, not_done = wait(futs, return_when=ALL_COMPLETED)
    print(len(done), len(not_done))
```

```text
4 0
```

---

## 2. Why does it exist?
Use it when you need a barrier: "continue only when these jobs finish", or "stop at the first one that completes".

---

## 4. How does it work?
It returns two sets, `done` and `not_done`. `return_when` can be `FIRST_COMPLETED`, `FIRST_EXCEPTION` or `ALL_COMPLETED`. Add `timeout` for a limit.
> 🧠 **Remember:** `wait` gives sets, `as_completed` gives a stream.

---

## 8. Common mistakes
### Mistake 1: Assuming sets are ordered
They are sets; sort by input if you need order.

---

## 10. Related concepts
- as_completed()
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
