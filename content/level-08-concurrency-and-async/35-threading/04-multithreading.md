---
title: "Multithreading"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Multithreading runs several threads in one process so slow waits (network, disk) overlap.**

```python
import threading, time
results = {}
def fetch(name):
    time.sleep(0.05)
    results[name] = name.upper()
ts = [threading.Thread(target=fetch, args=(n,)) for n in ("a", "b", "c")]
for t in ts: t.start()
for t in ts: t.join()
print(dict(sorted(results.items())))
```

```text
{'a': 'A', 'b': 'B', 'c': 'C'}
```

---

## 2. Why does it exist?
Three 0.05 s waits finish in about 0.05 s, not 0.15 s. That's the payoff for I/O-heavy code like downloads or API calls.

---

## 4. How does it work?
Because of the GIL, CPU-heavy threads do not run Python code in parallel. Blocking I/O and many C extensions release the GIL.
> 🎯 **Real world:** downloading many files, polling devices, GUI background work.

---

## 8. Common mistakes
### Mistake 1: Forgetting `join()`
The main thread may finish and print before workers are done.

---

## 10. Related concepts
- threading Module
- Creating Threads
- Global Interpreter Lock

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
