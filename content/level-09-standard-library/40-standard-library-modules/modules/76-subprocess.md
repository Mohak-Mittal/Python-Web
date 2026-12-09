---
title: "subprocess"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`subprocess` runs other programs and captures their output and exit status.**

```python
import subprocess, sys
r = subprocess.run([sys.executable, "-c", "print('hello'); import sys; sys.exit(3)"],
                   capture_output=True, text=True)
print(r.stdout.strip(), r.returncode)
try:
    subprocess.run([sys.executable, "-c", "raise SystemExit(1)"], check=True)
except subprocess.CalledProcessError as e:
    print("failed with", e.returncode)
```

```text
hello 3
failed with 1
```

---

## 2. Why does it exist?
Pass the command as a **list**, use `check=True` to raise on failure, and `timeout=` to avoid hanging.

---

## 4. How does it work?
`Popen` offers streaming control. Avoid `shell=True` with untrusted input (command injection). `capture_output=True` collects stdout and stderr.
> ⚠️ **Watch out:** never put user text into a shell string.

---

## 8. Common mistakes
### Mistake 1: `shell=True` with f-strings
That is how command injection happens.

---

## 10. Related concepts
- Process Communication
- os
- shlex

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
