---
title: "Process Communication"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**Processes started with `subprocess` talk through pipes: you write to their stdin and read their stdout and stderr.**

```python
import subprocess, sys
r = subprocess.run([sys.executable, "-c", "import sys; print(sys.stdin.read().upper())"],
                   input="hello", capture_output=True, text=True)
print(r.stdout.strip())
```

```text
HELLO
```

---

## 2. Why does it exist?
This is how you feed data to a program and read its answer without temporary files.

---

## 4. How does it work?
`run(..., input=..., capture_output=True)` is simplest. For streaming use `Popen` with `stdout=PIPE` and `communicate()`. Reading and writing large data by hand can deadlock; use `communicate()`.
> 💡 **Tip:** `text=True` gives strings instead of bytes.

---

## 8. Common mistakes
### Mistake 1: Writing and reading pipes manually
Buffers fill and both sides block; use `communicate()`.

---

## 10. Related concepts
- subprocess
- Signals
- Inter-Process Communication

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
