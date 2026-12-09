---
title: "File Permissions"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**File permissions control who may read, write or run a file; give files the least access they need.**

```python
import os, stat, tempfile
fd, path = tempfile.mkstemp()
os.close(fd)
os.chmod(path, 0o600)                      # owner read/write only
mode = os.stat(path).st_mode
print(oct(stat.S_IMODE(mode)), stat.filemode(mode))
```

```text
0o600 -rw-------
```

---

## 2. Why does it exist?
Octal digits are owner, group, others: `0o600` (owner read/write), `0o644` (owner write, everyone read), `0o755` (executable). Secrets and keys should be `0o600`.

---

## 4. How does it work?
Create files with the right mode from the start: `os.open(path, os.O_WRONLY | os.O_CREAT, 0o600)`, so there's no moment when they're readable. Windows uses ACLs instead.
> 💡 **Tip:** `os.umask` controls the default permissions of new files.

---

## 8. Common mistakes
### Mistake 1: `chmod 777` to "fix" a permission error
Find the real cause and grant the minimum.

---

## 10. Related concepts
- Safe File Handling
- stat
- Path Traversal

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
