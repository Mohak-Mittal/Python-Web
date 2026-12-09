---
title: "GIL"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**GIL is the common short name for the Global Interpreter Lock that serializes bytecode execution across threads in CPython.**

```python
import sys
print(sys.getswitchinterval())
```

```text
0.005
```

---

## 2. Why does it exist?
You will hear "the GIL" in every talk about Python performance.

---

## 4. How does it work?
The interpreter asks the running thread to give up the GIL after a switch interval (5 ms by default) so other threads get turns, and a thread releases it during blocking calls. Python 3.13 added an experimental build without it (PEP 703).
> 🧠 **Remember:** One thread runs Python bytecode at a time, but many can wait on I/O at once.

---

## 8. Common mistakes
### Mistake 1: Using threads to speed up number crunching
Pure-Python CPU work gains nothing and may even slow down.

---

## 10. Related concepts
- Global Interpreter Lock
- Free-Threaded Python
- Processes versus Threads

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
