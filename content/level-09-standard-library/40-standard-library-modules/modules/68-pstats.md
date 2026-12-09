---
title: "pstats"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`pstats` loads, sorts and prints profile results from `cProfile`.**

```python
import cProfile, pstats, io
pr = cProfile.Profile()
pr.runcall(lambda: sorted(range(5000), reverse=True))
out = io.StringIO()
st = pstats.Stats(pr, stream=out).strip_dirs().sort_stats("tottime")
st.print_stats(2)
print("tottime" in out.getvalue())
```

```text
True
```

---

## 2. Why does it exist?
Sort by `cumulative` (time including sub-calls) or `tottime` (time in the function itself). `print_callers` shows who called a function.

---

## 4. How does it work?
Load a saved file with `pstats.Stats("out.prof")`. `strip_dirs()` shortens paths.
> 🧠 **Remember:** `tottime` = own time; `cumulative` = own time plus callees.

---

## 8. Common mistakes
### Mistake 1: Reading `tottime` as the whole cost
Callees are excluded.

---

## 10. Related concepts
- cProfile
- profile
- Performance Optimization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
