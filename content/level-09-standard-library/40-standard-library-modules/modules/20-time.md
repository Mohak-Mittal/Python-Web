---
title: "time"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`time` gives low-level clocks and sleeping: `time()`, `monotonic()`, `perf_counter()` and `sleep()`.**

```python
import time
t0 = time.perf_counter()
time.sleep(0.01)
elapsed = time.perf_counter() - t0
print(elapsed >= 0.01, time.time() > 1_700_000_000)
print(time.strftime("%Y", time.gmtime(0)), time.monotonic() >= 0)
```

```text
True True
1970 True
```

---

## 2. Why does it exist?
Use `perf_counter` to time code and `monotonic` for timeouts; both never go backwards. `time.time()` is wall-clock seconds since 1970 and can jump.

---

## 4. How does it work?
`gmtime`/`localtime` turn seconds into a `struct_time`; `mktime` goes back. Use `datetime` for human dates.
> 💡 **Tip:** use `timeit` for micro-benchmarks.

---

## 8. Common mistakes
### Mistake 1: Timing with `time.time()`
Clock changes can break the result; use `perf_counter`.

---

## 10. Related concepts
- datetime
- timeit
- sched Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
