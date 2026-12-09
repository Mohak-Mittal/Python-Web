---
title: "Thread-Local Storage"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Thread-local storage gives each thread its own private copy of a variable.**

```python
import threading
local = threading.local()
seen = []
def work(n):
    local.value = n
    seen.append(local.value)

ts = [threading.Thread(target=work, args=(i,)) for i in range(3)]
for t in ts: t.start()
for t in ts: t.join()
print(sorted(seen), hasattr(local, "value"))
```

```text
[0, 1, 2] False
```

---

## 2. Why does it exist?
Use it for per-thread connections, request context or caches without passing arguments around and without locks.

---

## 4. How does it work?
Attributes set in one thread are invisible to others. In `asyncio` code use `contextvars` instead, since many tasks share one thread.
> 💡 **Tip:** the main thread doesn't see attributes set by workers.

---

## 8. Common mistakes
### Mistake 1: Using thread-locals with `asyncio`
Tasks share a thread; use `contextvars.ContextVar`.

---

## 10. Related concepts
- threading.local()
- Thread Identification
- Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
