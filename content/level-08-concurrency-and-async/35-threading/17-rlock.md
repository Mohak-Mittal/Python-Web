---
title: "RLock"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**An `RLock` (reentrant lock) can be acquired again by the thread that already holds it.**

```python
import threading
rl = threading.RLock()

def outer():
    with rl:
        inner()
def inner():
    with rl:
        return "ok"

print(outer())
```

```text
None
```

---

## 2. Why does it exist?
Useful when a locked method calls another locked method of the same object. With a plain `Lock` that would deadlock.

---

## 4. How does it work?
It counts acquisitions and frees only when released the same number of times. Slightly slower than `Lock`.
> 💡 **Tip:** prefer restructuring code to avoid needing re-entry, but `RLock` is the right tool when you can't.

---

## 8. Common mistakes
### Mistake 1: Using `RLock` everywhere "just in case"
It can hide design problems.

---

## 10. Related concepts
- Locks
- Deadlocks
- Synchronization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
