---
title: "Barriers"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A `Barrier` makes a fixed number of threads wait for each other before any continues.**

```python
import threading
b = threading.Barrier(3)
order = []
def worker(n):
    order.append(("before", n))
    b.wait()
    order.append(("after", n))

ts = [threading.Thread(target=worker, args=(i,)) for i in range(3)]
for t in ts: t.start()
for t in ts: t.join()
print([s for s, _ in order[:3]], [s for s, _ in order[3:]])
```

```text
['before', 'before', 'before'] ['after', 'after', 'after']
```

---

## 2. Why does it exist?
Great for phased work: everyone finishes phase one before anyone begins phase two.

---

## 4. How does it work?
Create it with the number of parties. `wait()` blocks until all arrive, then releases all together. A timeout or `abort()` raises `BrokenBarrierError`.
> 🧠 **Remember:** nobody passes until everybody arrives.

---

## 8. Common mistakes
### Mistake 1: Wrong party count
Too high and everyone waits forever.

---

## 10. Related concepts
- Events
- Conditions
- Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
