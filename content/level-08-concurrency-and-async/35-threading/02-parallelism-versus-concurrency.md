---
title: "Parallelism versus Concurrency"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Concurrency is juggling many tasks; parallelism is literally running them at the same moment on several CPU cores.**

```python
import os
print(os.cpu_count() >= 1)
```

```text
True
```

---

## 2. Why does it exist?
One cook switching between pans is concurrent. Two cooks at two stoves is parallel. In CPython, threads give concurrency; processes give true parallelism for CPU work.

---

## 4. How does it work?
I/O-bound work (waiting) benefits from threads or `asyncio`. CPU-bound work (calculating) needs processes, native extensions, or the free-threaded build (3.13+, experimental).
> 💡 **Tip:** profile first: is the program waiting or calculating?

---

## 8. Common mistakes
### Mistake 1: Using processes for tiny I/O tasks
Startup and pickling costs outweigh the gain.

---

## 10. Related concepts
- Concurrency
- Processes versus Threads
- Global Interpreter Lock

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
