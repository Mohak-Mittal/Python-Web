---
title: "Inter-Process Communication"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**Inter-process communication (IPC) is how separate processes exchange data: pipes, queues, shared memory, managers, sockets and files.**

```python
from multiprocessing import Process, Queue

def worker(q):
    q.put("result from child")

if __name__ == "__main__":
    q = Queue()
    p = Process(target=worker, args=(q,))
    p.start()
    print(q.get())
    p.join()
```

---

## 2. Why does it exist?
Processes don't share variables, so data must be sent. Choose by need: a `Queue` for many messages, a `Pipe` for two ends, shared memory for big arrays.

---

## 4. How does it work?
Most IPC pickles the objects it sends, so they must be picklable and large objects are slow to move.
> 🧠 **Remember:** send small messages; share big buffers.

---

## 8. Common mistakes
### Mistake 1: Sending huge objects through queues
Use shared memory or files.

---

## 10. Related concepts
- Pipes
- Queues
- Shared Memory

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
