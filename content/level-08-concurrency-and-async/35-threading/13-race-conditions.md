---
title: "Race Conditions"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A race condition is when the result depends on the unlucky timing of threads touching shared data.**

```python
import threading
count = 0
def add():
    global count
    for _ in range(100_000):
        count += 1   # read, add, write: not atomic

ts = [threading.Thread(target=add) for _ in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print(count)   # may be less than 400000
```

---

## 2. Why does it exist?
`count += 1` is several steps. Two threads can read the same old value and both write the same new one, losing an update. Results vary run to run.

---

## 4. How does it work?
Fix by protecting the update with a `Lock`, using a thread-safe queue, or avoiding shared mutable state.
> ⚠️ **Watch out:** races can hide for months and appear under load.

---

## 8. Common mistakes
### Mistake 1: Assuming `+=` is atomic because of the GIL
The GIL doesn't make multi-step updates safe.

---

## 10. Related concepts
- Thread Safety
- Critical Sections
- Locks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
