---
title: "with Statement"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**The `with` statement runs a block between a context manager's setup and cleanup, guaranteeing the cleanup.**

```python
import io
with io.StringIO("a\nb") as f:
    print(f.read().split())
print(f.closed)
```

```text
['a', 'b']
True
```

---

## 2. Why does it exist?
Files, locks, network connections and database transactions all need dependable cleanup.

---

## 4. How does it work?
```python
import threading
lock = threading.Lock()
with lock:
    print("locked:", lock.locked())
print("locked:", lock.locked())
```

```text
locked: True
locked: False
```
Names bound by `as` remain available after the block.

---

## 8. Common mistakes
### Mistake 1: Using the resource after the block
The file is closed.

---

## 10. Related concepts
- Context Manager Protocol
- Multiple Context Managers
- File Handling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
