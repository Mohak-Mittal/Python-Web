---
title: "Processes versus Threads"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A process has its own memory and interpreter; threads live inside one process and share its memory.**

```python
import threading
data = []
t = threading.Thread(target=lambda: data.append("from thread"))
t.start(); t.join()
print(data)
```

```text
['from thread']
```

---

## 2. Why does it exist?
Threads are light and share data easily, but sharing causes races. Processes are isolated and can use many cores, but talking between them needs pickling and IPC.

---

## 4. How does it work?
Rule of thumb: threads for I/O waiting, processes for CPU work, `asyncio` for thousands of connections.
> 🧠 **Remember:** shared memory (threads) = fast but risky; separate memory (processes) = safe but slower to share.

---

## 8. Common mistakes
### Mistake 1: Mutating a list in a child process and expecting the parent to see it
Each process has its own copy.

---

## 10. Related concepts
- Multithreading
- Multiprocessing
- Parallelism versus Concurrency

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
