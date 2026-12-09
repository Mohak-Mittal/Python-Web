---
title: "Joining Threads"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**`thread.join()` makes the caller wait until that thread has finished.**

```python
import threading, time
done = []
def slow():
    time.sleep(0.05); done.append(1)
t = threading.Thread(target=slow); t.start()
t.join()
print(done)
```

```text
[1]
```

---

## 2. Why does it exist?
Without `join`, the main thread can move on (or exit) while workers still run. `join(timeout)` waits at most that many seconds; check `is_alive()` afterwards.

---

## 4. How does it work?
Join every non-daemon thread you start, or use an executor that joins for you.
> 💡 **Tip:** start all threads first, then join them all; joining inside the start loop makes work sequential.

---

## 8. Common mistakes
### Mistake 1: Starting and joining one by one
That removes all the concurrency.

---

## 10. Related concepts
- Starting Threads
- Thread Lifecycle
- Daemon Threads

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
