---
title: "Starting Threads"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**`thread.start()` begins running the thread's function concurrently; it can be called only once.**

```python
import threading
t = threading.Thread(target=lambda: None)
print(t.is_alive())
t.start(); t.join()
try:
    t.start()
except RuntimeError as e:
    print("RuntimeError")
```

```text
False
RuntimeError
```

---

## 2. Why does it exist?
Calling `run()` directly would execute the function in the current thread, with no concurrency. `start()` creates the real thread.

---

## 4. How does it work?
After `start()` the order in which threads run is up to the operating system, so never depend on it.
> 🧠 **Remember:** `start()` launches; `run()` is what the thread executes.

---

## 8. Common mistakes
### Mistake 1: Calling `t.run()` instead of `t.start()`
No new thread is created.

---

## 10. Related concepts
- Creating Threads
- Joining Threads
- Thread Lifecycle

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
