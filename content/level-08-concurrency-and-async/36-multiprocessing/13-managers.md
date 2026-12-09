---
title: "Managers"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**A `Manager` runs a server process that holds shared Python objects (lists, dicts) and gives other processes proxies to them.**

```python
from multiprocessing import Manager, Process

def add(d, k):
    d[k] = k * 2

if __name__ == "__main__":
    with Manager() as m:
        d = m.dict()
        ps = [Process(target=add, args=(d, i)) for i in range(3)]
        for p in ps: p.start()
        for p in ps: p.join()
        print(dict(d))   # {0: 0, 1: 2, 2: 4}
```

---

## 2. Why does it exist?
It is the easy way to share dicts, lists, queues and locks, even across machines. It is slower than shared memory because every access goes through the server.

---

## 4. How does it work?
Nested mutable values are not tracked: `d["x"].append(1)` won't update the manager's copy; reassign instead.
> ⚠️ **Watch out:** modifying a mutable value inside a manager dict does nothing visible.

---

## 8. Common mistakes
### Mistake 1: Mutating nested objects in a manager dict
Reassign the whole value.

---

## 10. Related concepts
- Shared Arrays
- Inter-Process Communication
- Queues

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
