---
title: "threading"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`threading` runs several threads in one process, useful for overlapping slow I/O waits.**

```python
import threading
results = []
lock = threading.Lock()
def work(n):
    with lock:
        results.append(n * n)
ts = [threading.Thread(target=work, args=(i,)) for i in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print(sorted(results))
```

```text
[0, 1, 4, 9]
```

---

## 2. Why does it exist?
The GIL limits CPU-bound speed-ups, but threads shine for network and disk waits. Protect shared data with a `Lock`.

---

## 4. How does it work?
`Thread`, `Lock`, `Event`, `Semaphore`, `Condition`, `Barrier`, `local`, `Timer`. Prefer `ThreadPoolExecutor` for pools of jobs.
> 🧠 **Remember:** start every thread, then join every thread.

---

## 8. Common mistakes
### Mistake 1: Updating shared state without a lock
Race conditions lose updates.

---

## 10. Related concepts
- Threading
- concurrent.futures
- queue

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
