---
title: "Command Injection"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Command injection is when user text becomes part of a shell command and runs extra commands.**

```python
import subprocess, sys, shlex
filename = "notes.txt; echo INJECTED"

# SAFE: argument list, no shell
r = subprocess.run([sys.executable, "-c", "import sys; print(sys.argv[1])", filename], capture_output=True, text=True)
print(r.stdout.strip())

print(shlex.quote(filename))
```

```text
notes.txt; echo INJECTED
'notes.txt; echo INJECTED'
```

---

## 2. Why does it exist?
Passing a list means the whole text is one argument, so `;` has no special meaning. With `shell=True`, the shell interprets it and runs the second command.

---

## 4. How does it work?
Use `shell=False` (default), a list of arguments, and `shlex.quote` only if a shell is unavoidable. Validate that values look like what you expect (an allowed filename pattern).
> ⚠️ **Watch out:** `os.system(f"...{user}")` is almost always vulnerable.

---

## 8. Common mistakes
### Mistake 1: `subprocess.run(f"ls {path}", shell=True)`
Use `["ls", path]`.

---

## 10. Related concepts
- Subprocess Security
- Code Injection
- SQL Injection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
