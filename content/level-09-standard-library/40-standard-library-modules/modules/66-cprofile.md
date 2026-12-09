---
title: "cProfile"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`cProfile` records how much time each function takes, so you can find the slow parts.**

```python
import cProfile, pstats, io
def slow(): return sum(i * i for i in range(20000))
def main(): return [slow() for _ in range(5)]
pr = cProfile.Profile(); pr.enable(); main(); pr.disable()
s = io.StringIO()
pstats.Stats(pr, stream=s).sort_stats("cumulative").print_stats(3)
print("slow" in s.getvalue())
```

```text
True
```
```bash
python -m cProfile -s cumulative myscript.py
```

---

## 2. Why does it exist?
It shows call counts and times per function. Fix the biggest hotspots first; don't guess.

---

## 4. How does it work?
Add `-o out.prof` to save results, and view them with `pstats` or visual tools like `snakeviz`. Profiling slows the program somewhat.
> 🧠 **Remember:** measure first, then optimise.

---

## 8. Common mistakes
### Mistake 1: Optimising without profiling
You might speed up code that doesn't matter.

---

## 10. Related concepts
- profile
- pstats
- timeit

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
