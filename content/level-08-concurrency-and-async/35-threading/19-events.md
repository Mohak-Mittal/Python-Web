---
title: "Events"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**An `Event` is a flag threads can wait on until another thread sets it.**

```python
import threading
ready = threading.Event()
log = []
def waiter():
    ready.wait()
    log.append("go")

t = threading.Thread(target=waiter); t.start()
ready.set(); t.join()
print(log, ready.is_set())
```

```text
['go'] True
```

---

## 2. Why does it exist?
It is a simple "start signal" or "please stop" message between threads.

---

## 4. How does it work?
Methods: `set()`, `clear()`, `is_set()`, `wait(timeout)`. A worker loop often checks `while not stop.is_set():` to shut down cleanly.
> 💡 **Tip:** an Event is the clean way to stop a thread.

---

## 8. Common mistakes
### Mistake 1: Killing threads
Python can't force-stop a thread; ask it to stop with an Event.

---

## 10. Related concepts
- Conditions
- Daemon Threads
- Semaphores

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
