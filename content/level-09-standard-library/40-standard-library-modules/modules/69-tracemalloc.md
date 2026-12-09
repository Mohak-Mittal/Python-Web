---
title: "tracemalloc"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`tracemalloc` tracks Python memory allocations and shows which lines use the most.**

```python
import tracemalloc
tracemalloc.start()
data = [str(i) * 5 for i in range(2000)]
snap = tracemalloc.take_snapshot()
top = snap.statistics("lineno")[0]
print(top.size > 0, top.count > 0)
tracemalloc.stop()
```

```text
True True
```

---

## 2. Why does it exist?
Take snapshots before and after suspicious code and compare them with `snapshot.compare_to(old, "lineno")` to find leaks.

---

## 4. How does it work?
It adds overhead, so enable it only while debugging. Start it with `python -X tracemalloc` or `PYTHONTRACEMALLOC=1` to catch early allocations.
> 💡 **Tip:** compare two snapshots to see growth.

---

## 8. Common mistakes
### Mistake 1: Starting it too late
Objects created earlier aren't traced.

---

## 10. Related concepts
- Memory Profiling
- Memory Leaks
- cProfile

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
