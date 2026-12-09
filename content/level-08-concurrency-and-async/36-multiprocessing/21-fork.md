---
title: "Fork"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`fork` clones the running process, so the child instantly has a copy of the parent's memory.**

```python
import multiprocessing as mp

data = [1, 2, 3]   # inherited by the child via fork

def show():
    print(data)

if __name__ == "__main__":
    ctx = mp.get_context("fork")   # not available on Windows
    p = ctx.Process(target=show)
    p.start(); p.join()
```

---

## 2. Why does it exist?
It's fast and lets children use big read-only data without copying. It's the traditional default on Linux.

---

## 4. How does it work?
Dangerous with threads: locks held by other threads at fork time stay locked forever in the child. macOS considers it unsafe and Python 3.14 moved Linux away from it.
> ⚠️ **Watch out:** forking a multi-threaded program can deadlock the child.

---

## 8. Common mistakes
### Mistake 1: Forking after starting threads
Prefer `spawn` or `forkserver`.

---

## 10. Related concepts
- Spawn
- Forkserver
- Start Methods

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
