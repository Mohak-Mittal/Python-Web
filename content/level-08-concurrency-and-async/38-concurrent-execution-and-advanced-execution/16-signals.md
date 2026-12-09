---
title: "Signals"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**A signal is a small message the operating system sends to a process, such as "interrupt" or "terminate".**

```python
import signal
hits = []
signal.signal(signal.SIGINT, lambda s, f: hits.append("got SIGINT"))
signal.raise_signal(signal.SIGINT)
print(hits)
```

```text
['got SIGINT']
```

---

## 2. Why does it exist?
Pressing Ctrl+C sends `SIGINT`, which Python turns into `KeyboardInterrupt`. Handlers let you clean up on shutdown or on `SIGTERM`.

---

## 4. How does it work?
`signal.signal(sig, handler)` works only in the main thread. Available signals depend on the OS (Windows has few). Handlers run between bytecode instructions, so keep them simple.
> ⚠️ **Watch out:** `SIGKILL` and `SIGSTOP` cannot be caught.

---

## 8. Common mistakes
### Mistake 1: Installing handlers from a non-main thread
It raises `ValueError`.

---

## 10. Related concepts
- subprocess
- Process Termination
- Scheduling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
