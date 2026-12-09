---
title: "Synchronization"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Synchronization is coordinating threads so they cooperate safely over shared data and timing.**

```python
import threading, queue
q = queue.Queue()
results = []
def worker():
    while True:
        item = q.get()
        if item is None:
            break
        results.append(item * 2)

t = threading.Thread(target=worker); t.start()
for i in range(3): q.put(i)
q.put(None); t.join()
print(results)
```

```text
[0, 2, 4]
```

---

## 2. Why does it exist?
Tools: `Lock`, `RLock`, `Semaphore`, `Event`, `Condition`, `Barrier` and `queue.Queue`. A queue is often the simplest, safest choice.

---

## 4. How does it work?
Prefer message passing over shared state: threads hand data over through a queue, so no locks are needed in your code.
> 🧠 **Remember:** "Don't communicate by sharing memory; share memory by communicating."

---

## 8. Common mistakes
### Mistake 1: Reaching for locks first
Try a queue or immutable data before locks.

---

## 10. Related concepts
- Locks
- Events
- Thread Pools

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
