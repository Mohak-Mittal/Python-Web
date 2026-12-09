---
title: "Process Pools"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**A process pool keeps a fixed set of worker processes and spreads function calls across them.**

```python
from multiprocessing import Pool

def square(n): return n * n

if __name__ == "__main__":
    with Pool(processes=4) as pool:
        print(pool.map(square, range(8)))   # [0, 1, 4, 9, 16, 25, 36, 49]
```

---

## 2. Why does it exist?
It avoids paying process start-up for each job and handles splitting work for you. Perfect for "same function over many inputs".

---

## 4. How does it work?
`map` keeps order, `imap_unordered` returns results as they come, `apply_async` submits single jobs, `starmap` unpacks argument tuples. Use `chunksize` for many tiny tasks.
> 💡 **Tip:** the function must be defined at module top level so it can be pickled.

---

## 8. Common mistakes
### Mistake 1: Passing a lambda to `pool.map`
Lambdas can't be pickled.

---

## 10. Related concepts
- ProcessPoolExecutor
- Pickling in Multiprocessing
- Start Methods

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
