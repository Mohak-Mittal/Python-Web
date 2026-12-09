---
title: "multiprocessing"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`multiprocessing` runs code in separate processes to use several CPU cores.**

```python
from multiprocessing import Pool

def square(n): return n * n

if __name__ == "__main__":
    with Pool(4) as pool:
        print(pool.map(square, range(5)))   # [0, 1, 4, 9, 16]
```

---

## 2. Why does it exist?
Each process has its own memory and GIL, so CPU-heavy work really runs in parallel. Data moves by pickling, through queues, pipes or shared memory.

---

## 4. How does it work?
Always use the `if __name__ == "__main__":` guard. For simple jobs, `concurrent.futures.ProcessPoolExecutor` has an easier API.
> ⚠️ **Watch out:** functions sent to workers must be top-level and picklable.

---

## 8. Common mistakes
### Mistake 1: Missing the main guard
On Windows and macOS it can start processes recursively.

---

## 10. Related concepts
- Multiprocessing
- concurrent.futures
- threading

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
