---
title: "Concurrency"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Concurrency means managing several tasks whose lifetimes overlap, even if only one runs at any instant.**

```python
import threading
out = []
def work(n): out.append(n * n)
ts = [threading.Thread(target=work, args=(i,)) for i in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print(sorted(out))
```

```text
[0, 1, 4, 9]
```

---

## 2. Why does it exist?
A cook who chops while the soup simmers is concurrent: waiting time is used for other work. It keeps programs responsive during slow I/O like network or disk.

---

## 4. How does it work?
Python offers three models: threads (`threading`), processes (`multiprocessing`) and cooperative tasks (`asyncio`). Pick by workload: I/O-bound or CPU-bound.
> 🧠 **Remember:** concurrency is about structure; parallelism is about simultaneous execution.

---

## 8. Common mistakes
### Mistake 1: Expecting threads to speed up pure calculation
The GIL lets only one thread run Python bytecode at a time.

---

## 10. Related concepts
- Parallelism versus Concurrency
- Multithreading
- Processes versus Threads

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
