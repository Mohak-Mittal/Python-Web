---
title: "Thread Names"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Every thread has a name you can set and read, which makes logs and debugging far clearer.**

```python
import threading
t = threading.Thread(target=lambda: print("hello from", threading.current_thread().name), name="downloader")
t.start(); t.join()
print(threading.current_thread().name)
```

```text
hello from downloader
MainThread
```

---

## 2. Why does it exist?
Default names look like `Thread-1`. Meaningful names make log lines like `[downloader] done` easy to follow.

---

## 4. How does it work?
Use `name=` in the constructor or `t.name = ...`. Add `%(threadName)s` to `logging` formats to include it automatically.
> 💡 **Tip:** name threads after their job.

---

## 8. Common mistakes
### Mistake 1: Relying on the default name for logic
Names aren't unique identifiers.

---

## 10. Related concepts
- Thread Identification
- Creating Threads
- threading Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
