---
title: "timeit"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`timeit` measures how long small code snippets take, reducing noise by repeating them.**

```python
import timeit
t = timeit.timeit("sum(range(100))", number=1000)
print(t > 0)
best = min(timeit.repeat("x = [i for i in range(100)]", repeat=3, number=100))
print(best > 0)
```

```text
True
True
```
```bash
python -m timeit "sum(range(100))"
```

---

## 2. Why does it exist?
Run each snippet many times and take the minimum to find the code's true speed. It disables garbage collection while timing for consistency.

---

## 4. How does it work?
Pass `setup="..."` for imports and `globals=globals()` to use your own names. Results vary by machine, so only compare within one run.
> 💡 **Tip:** use `min(repeat(...))`, not the average.

---

## 8. Common mistakes
### Mistake 1: Timing one run with `time.time()`
Noise swamps small differences.

---

## 10. Related concepts
- cProfile
- time
- Performance Optimization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
