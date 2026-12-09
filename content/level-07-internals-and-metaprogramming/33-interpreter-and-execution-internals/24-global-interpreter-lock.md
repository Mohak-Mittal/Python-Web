---
title: "Global Interpreter Lock"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The Global Interpreter Lock is a mutex in CPython that lets only one thread execute Python bytecode at a time.**

```python
import threading
count = 0
lock = threading.Lock()
def work():
    global count
    for _ in range(1000):
        with lock:
            count += 1
ts = [threading.Thread(target=work) for _ in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print(count)
```

```text
4000
```

---

## 2. Why does it exist?
It keeps CPython's memory management (reference counts) simple and safe, at the cost of no CPU parallelism across threads for pure-Python code.

---

## 4. How does it work?
The GIL is released during blocking I/O and by many C extensions (like NumPy), so threads help I/O-bound work. For CPU-bound work use `multiprocessing` or `concurrent.futures.ProcessPoolExecutor`.
> ⚠️ **Watch out:** The GIL does not make your code thread safe; `count += 1` is several steps and can still race, so use locks.

---

## 8. Common mistakes
### Mistake 1: Thinking the GIL removes the need for locks
It protects the interpreter, not your logic.

---

## 10. Related concepts
- GIL
- Free-Threaded Python
- Multithreading

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
