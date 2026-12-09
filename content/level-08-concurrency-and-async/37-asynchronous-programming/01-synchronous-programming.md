---
title: "Synchronous Programming"
type: python-concept
level: 8
topic: 37
tags: []
---

## 1. What is it?
**Synchronous code runs one step at a time: each line finishes before the next starts.**

```python
import time
def task(name):
    time.sleep(0.02)
    return name

print([task(n) for n in "abc"])
```

```text
['a', 'b', 'c']
```

---

## 2. Why does it exist?
It is easy to read and debug, because the order of events is the order of the lines. The downside: while one step waits, the whole program waits.

---

## 4. How does it work?
Three 0.02 s waits take 0.06 s. For slow I/O (network, disk) that idle time adds up, which is what async and threads fix.
> 🧠 **Remember:** synchronous = one thing at a time, in order.

---

## 8. Common mistakes
### Mistake 1: Calling it "bad"
It is simplest and perfect when nothing needs to overlap.

---

## 10. Related concepts
- Asynchronous Programming
- Blocking Operations
- Non-Blocking Operations

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
