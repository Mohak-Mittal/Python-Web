---
title: "Subprocess Security"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Run other programs with an argument list, a fixed executable, a timeout and a minimal environment.**

```python
import subprocess, sys
r = subprocess.run(
    [sys.executable, "-c", "import os; print(sorted(os.environ))"],
    capture_output=True, text=True, timeout=5, check=True,
    env={"PATH": "/usr/bin"},            # only what the child needs
)
print(r.stdout.strip())
```

```text
['LC_CTYPE', 'PATH']
```

---

## 2. Why does it exist?
Limit what the child sees (`env=`), how long it runs (`timeout=`), and where it works (`cwd=`). Check the exit code with `check=True`.

---

## 4. How does it work?
Use full paths or `shutil.which` for the executable to avoid PATH tricks. Never pass secrets on the command line: other users can see them in the process list.
> 💡 **Tip:** pass secrets through stdin or environment variables.

---

## 8. Common mistakes
### Mistake 1: Putting a password in `args`
`ps` shows command lines.

---

## 10. Related concepts
- Command Injection
- subprocess
- Secrets Management

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
