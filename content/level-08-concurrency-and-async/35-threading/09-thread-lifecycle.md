---
title: "Thread Lifecycle"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**A thread goes through created, started (running or waiting), and finished.**

```python
import threading
t = threading.Thread(target=lambda: None)
print("created", t.is_alive())
t.start(); t.join()
print("finished", t.is_alive())
```

```text
created False
finished False
```

---

## 2. Why does it exist?
`is_alive()` is True only between `start()` and the end of `run()`. A finished thread can't be restarted; create a new one.

---

## 4. How does it work?
States aren't exposed as names in Python, but you can observe them with `is_alive()` and by using events for "ready" signals.
> 🧠 **Remember:** one `start()` per thread object.

---

## 8. Common mistakes
### Mistake 1: Reusing a finished thread
Make a new `Thread` object instead.

---

## 10. Related concepts
- Joining Threads
- Daemon Threads
- Thread Names

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
