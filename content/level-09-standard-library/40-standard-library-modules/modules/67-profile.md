---
title: "profile"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`profile` is the original pure-Python profiler with the same interface as `cProfile`, but slower.**

```python
import profile, pstats, io
def work(): return sum(range(1000))
p = profile.Profile()
p.runcall(work)
s = io.StringIO()
pstats.Stats(p, stream=s).print_stats(1)
print("function calls" in s.getvalue())
```

```text
True
```

---

## 2. Why does it exist?
Use `cProfile` in almost every case: it is a C extension with lower overhead. `profile` is mainly useful if you need to extend or customise a profiler in Python.

---

## 4. How does it work?
Both write data that `pstats` can read. A third kind, sampling profilers (like `py-spy`), run with almost no slowdown.
> 💡 **Tip:** use `cProfile`; reach for `profile` only to hack on the profiler itself.

---

## 8. Common mistakes
### Mistake 1: Using `profile` for large programs
It adds heavy overhead.

---

## 10. Related concepts
- cProfile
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
