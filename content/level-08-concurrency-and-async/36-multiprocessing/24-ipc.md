---
title: "IPC"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**IPC, inter-process communication, is the family of ways separate processes talk: pipes, queues, shared memory, sockets, files and signals.**

```python
import os
r, w = os.pipe()
os.write(w, b"ping")
print(os.read(r, 4))
os.close(r); os.close(w)
```

```text
b'ping'
```

---

## 2. Why does it exist?
Pick by size and style: small messages go through queues or pipes, big data through shared memory, services through sockets, and simple "something happened" through signals or files.

---

## 4. How does it work?
`multiprocessing` wraps the common cases. Beyond one machine, use sockets, message brokers or HTTP.
> 🧠 **Remember:** processes share nothing, so IPC is how you share anything.

---

## 8. Common mistakes
### Mistake 1: Using shared files for rapid messages
Prefer queues or pipes.

---

## 10. Related concepts
- Inter-Process Communication
- Pipes
- Shared Memory

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
