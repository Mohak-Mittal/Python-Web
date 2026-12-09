---
title: "multiprocessing Module"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**The `multiprocessing` module is the standard-library toolkit for creating and coordinating processes.**

```python
import multiprocessing as mp
print(mp.cpu_count() >= 1)
print(mp.get_start_method() in ("fork", "spawn", "forkserver"))
print([n for n in ("Process", "Pool", "Queue", "Pipe", "Value", "Array", "Manager", "Lock") if hasattr(mp, n)])
```

```text
True
True
['Process', 'Pool', 'Queue', 'Pipe', 'Value', 'Array', 'Manager', 'Lock']
```

---

## 2. Why does it exist?
Its API deliberately mirrors `threading`, so `Process`, `Lock`, `Event` and `Queue` feel familiar, but they work across processes.

---

## 4. How does it work?
Main pieces: `Process`, `Pool`, `Queue`, `Pipe`, `Value`/`Array`, `Manager`, locks and `shared_memory`. For simple pools, `concurrent.futures.ProcessPoolExecutor` is friendlier.
> 💡 **Tip:** `multiprocessing.cpu_count()` tells you a sensible pool size for CPU work.

---

## 8. Common mistakes
### Mistake 1: Using it for tiny tasks
Process start-up and pickling cost more than the work.

---

## 10. Related concepts
- Process Creation
- Process Pools
- Inter-Process Communication

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
