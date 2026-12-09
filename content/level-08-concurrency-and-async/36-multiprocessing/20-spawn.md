---
title: "Spawn"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`spawn` starts a brand-new Python interpreter and re-imports your main module.**

```python
import multiprocessing as mp

def work(x): return x * 2

if __name__ == "__main__":
    ctx = mp.get_context("spawn")
    with ctx.Pool(2) as pool:
        print(pool.map(work, [1, 2, 3]))
```

---

## 2. Why does it exist?
It's safe and portable: nothing is inherited except what you pass (pickled). It is the default on Windows and macOS.

---

## 4. How does it work?
Slower to start than `fork`. The main guard is mandatory, and targets must be importable top-level functions.
> 💡 **Tip:** use `spawn` for predictability, especially with threads or GUI libraries in the parent.

---

## 8. Common mistakes
### Mistake 1: Using lambdas or nested functions as targets
They can't be pickled.

---

## 10. Related concepts
- Fork
- Forkserver
- Pickling in Multiprocessing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
