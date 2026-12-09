---
title: "Start Methods"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**The start method is how a new process is created: `fork`, `spawn` or `forkserver`.**

```python
import multiprocessing as mp
print(mp.get_start_method() in ("fork", "spawn", "forkserver"))
print(sorted(mp.get_all_start_methods()))
```

```text
True
['fork', 'forkserver', 'spawn']
```

---

## 2. Why does it exist?
It changes behavior: what the child inherits, how fast startup is, and what needs pickling. The default differs by platform.

---

## 4. How does it work?
Defaults: Linux used `fork` up to 3.13 and switched to `forkserver` in 3.14; macOS and Windows use `spawn`. Set it once with `mp.set_start_method("spawn")` under the main guard, or use `get_context("spawn")`.
> ⚠️ **Watch out:** code that works with `fork` may break with `spawn`.

---

## 8. Common mistakes
### Mistake 1: Relying on inherited globals
`spawn` starts fresh and re-imports your module.

---

## 10. Related concepts
- Spawn
- Fork
- Forkserver

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
