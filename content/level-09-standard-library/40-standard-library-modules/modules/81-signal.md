---
title: "signal"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`signal` lets your program react to operating-system signals such as Ctrl+C (`SIGINT`) and `SIGTERM`.**

```python
import signal
log = []
def handler(signum, frame):
    log.append(signal.Signals(signum).name)
signal.signal(signal.SIGINT, handler)
signal.raise_signal(signal.SIGINT)
print(log)
signal.signal(signal.SIGINT, signal.default_int_handler)
```

```text
['SIGINT']
```

---

## 2. Why does it exist?
Use handlers for clean shutdown (close files, save state) when the program is stopped. Handlers must be installed from the main thread.

---

## 4. How does it work?
`SIGKILL` and `SIGSTOP` can't be caught. `signal.alarm(n)` (Unix) raises `SIGALRM` after n seconds, a crude timeout tool. On Windows only a few signals exist.
> 💡 **Tip:** `KeyboardInterrupt` is Python's wrapper for `SIGINT`.

---

## 8. Common mistakes
### Mistake 1: Doing heavy work inside a handler
Set a flag and handle it in the main loop.

---

## 10. Related concepts
- Signals
- subprocess
- Process Termination

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
