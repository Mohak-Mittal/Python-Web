---
title: "CPU-Bound Tasks"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**A CPU-bound task spends its time calculating, so its speed depends on processor power.**

```python
def count(n):
    total = 0
    for i in range(n):
        total += i * i
    return total
print(count(100000))
```

```text
333328333350000
```

---

## 2. Why does it exist?
Examples: image processing, compression, number crunching. Adding threads doesn't help in CPython because of the GIL.

---

## 4. How does it work?
Use processes (`ProcessPoolExecutor`, `multiprocessing`), native libraries (NumPy, Cython), or the free-threaded build (3.13+, experimental).
> 💡 **Tip:** if CPU use is near 100% on one core, you're CPU-bound.

---

## 8. Common mistakes
### Mistake 1: Using threads for number crunching
It's no faster, often slower.

---

## 10. Related concepts
- I/O-Bound Tasks
- GIL Impact
- Multiple Interpreters

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
