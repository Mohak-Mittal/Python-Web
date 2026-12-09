---
title: "Daemon Threads"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A daemon thread is a background thread that is killed automatically when the program's last normal thread ends.**

```python
import threading, time
def background():
    while True:
        time.sleep(0.01)

t = threading.Thread(target=background, daemon=True)
t.start()
print("daemon:", t.daemon)
print("main exits without waiting")
```

```text
daemon: True
main exits without waiting
```

---

## 2. Why does it exist?
Handy for heartbeats, monitors and loggers that shouldn't keep the program alive.

---

## 4. How does it work?
Daemon threads are stopped abruptly at shutdown: files may stay half-written. Set `daemon=True` before `start()`. Never use them for work that must complete.
> ⚠️ **Watch out:** no cleanup runs for daemon threads at exit.

---

## 8. Common mistakes
### Mistake 1: Using a daemon thread for important saving
It may be cut off mid-write.

---

## 10. Related concepts
- Thread Lifecycle
- Joining Threads
- Events

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
