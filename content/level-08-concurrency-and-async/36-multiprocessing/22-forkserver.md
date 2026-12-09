---
title: "Forkserver"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`forkserver` starts a clean helper process once and forks children from it on demand.**

```python
import multiprocessing as mp

def work(x): return x + 1

if __name__ == "__main__":
    ctx = mp.get_context("forkserver")   # Unix only
    with ctx.Pool(2) as pool:
        print(pool.map(work, [1, 2, 3]))
```

---

## 2. Why does it exist?
You get quick creation like `fork` but from a clean state without inherited threads or locks. It is the default on Linux from Python 3.14.

---

## 4. How does it work?
Arguments are pickled like `spawn`. Use `mp.set_forkserver_preload([...])` to pre-import heavy modules in the server.
> 🧠 **Remember:** fork's speed, spawn's safety, Unix only.

---

## 8. Common mistakes
### Mistake 1: Expecting inherited globals
Like `spawn`, children don't see parent changes.

---

## 10. Related concepts
- Spawn
- Fork
- Start Methods

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
