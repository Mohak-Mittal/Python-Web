---
title: "Interpreter Shutdown"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Interpreter shutdown is the cleanup phase after your program ends: `atexit` handlers run, threads are joined, and modules and objects are torn down.**

```python
import atexit
atexit.register(lambda: print("goodbye from atexit"))
print("main done")
```

```text
main done
goodbye from atexit
```

---

## 2. Why does it exist?
Resources such as files and locks should be released cleanly, and `atexit` is the hook for last-minute work.

---

## 4. How does it work?
Order: the main thread finishes, non-daemon threads are waited for, `atexit` callbacks run (last registered first), then modules are finalized. `__del__` timing at shutdown is unreliable, so prefer `with` and `atexit`.
> ⚠️ **Watch out:** `os._exit()` skips all of this cleanup.

---

## 8. Common mistakes
### Mistake 1: Relying on `__del__` for cleanup
It may not run, or may run when modules are half torn down.

---

## 10. Related concepts
- Interpreter Startup
- Runtime
- Daemon Threads

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
