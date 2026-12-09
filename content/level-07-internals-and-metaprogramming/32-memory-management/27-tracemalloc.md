---
title: "tracemalloc"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**`tracemalloc` traces Python memory allocations so you can see which lines allocate the most.**

```python
import tracemalloc
tracemalloc.start()
data = [str(i) * 10 for i in range(1000)]
current, peak = tracemalloc.get_traced_memory()
tracemalloc.stop()
print(current > 0, peak >= current)
```

```text
True True
```

---

## 2. Why does it exist?
It answers "where is my memory going?" and finds leaks by comparing snapshots taken at different times.

---

## 4. How does it work?
Use `tracemalloc.take_snapshot()` and `snapshot.statistics("lineno")` to list top allocators; `snapshot.compare_to(old, "lineno")` shows growth. It adds overhead, so use it while debugging.
> 💡 **Tip:** take a snapshot before and after the suspicious code.

---

## 8. Common mistakes
### Mistake 1: Leaving tracing on in production
It slows the program and uses extra memory.

---

## 10. Related concepts
- Memory Profiling
- Memory Leaks
- gc Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
