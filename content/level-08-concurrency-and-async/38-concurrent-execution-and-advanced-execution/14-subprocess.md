---
title: "subprocess"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**The `subprocess` module runs other programs from Python and lets you capture their output.**

```python
import subprocess, sys
r = subprocess.run([sys.executable, "-c", "print('hi')"], capture_output=True, text=True)
print(r.stdout.strip(), r.returncode)
```

```text
hi 0
```

---

## 2. Why does it exist?
Use it to call command-line tools, run scripts in isolation, or start background programs.

---

## 4. How does it work?
Prefer `subprocess.run([...list...])` with `check=True` to raise on failure. Avoid `shell=True` with untrusted input because it allows command injection.
> ⚠️ **Watch out:** pass arguments as a list, not one string, unless you really need a shell.

---

## 8. Common mistakes
### Mistake 1: `shell=True` with user text
A string like `"x; rm -rf ~"` becomes a real command.

---

## 10. Related concepts
- Process Communication
- Signals
- Executors

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
