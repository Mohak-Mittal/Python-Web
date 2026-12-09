---
title: "Pipes"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**A `Pipe` gives two connected endpoints; whatever one end sends, the other receives.**

```python
from multiprocessing import Process, Pipe

def child(conn):
    conn.send(["hello", 42])
    conn.close()

if __name__ == "__main__":
    parent_conn, child_conn = Pipe()
    p = Process(target=child, args=(child_conn,))
    p.start()
    print(parent_conn.recv())   # ['hello', 42]
    p.join()
```

---

## 2. Why does it exist?
It's fast and simple for one-to-one conversations. By default it is duplex (two-way); `Pipe(duplex=False)` makes it one-way.

---

## 4. How does it work?
`send()` pickles any object; `recv()` blocks until data arrives. Don't let two processes read or write the same end at once.
> ⚠️ **Watch out:** `recv()` on a closed pipe with no data raises `EOFError`.

---

## 8. Common mistakes
### Mistake 1: Sharing one endpoint between several writers
Messages can get corrupted; use a Queue.

---

## 10. Related concepts
- Queues
- Inter-Process Communication
- IPC

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
