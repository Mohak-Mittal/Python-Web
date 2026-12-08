---
title: "File Permissions"
type: python-concept
level: 4
topic: 19
tags: [file-permissions]
---

## 1. What is it?

**File permissions control who can read, write or execute a file. On Unix they are shown as `rwxr-xr--` or as a number like `0o754`.**

```python
import os, stat

os.chmod("script.sh", 0o755)
print(oct(os.stat("script.sh").st_mode & 0o777))
```

---

## 2. Why does it exist?

Permissions protect data and decide who may run or change files.

---

## 3. When should I use it?

Use them for private files (keys, passwords), shared files and scripts that must be executable.

---

## 4. How does it work?

### The three groups

| Group | Meaning |
|---|---|
| user (owner) | the file's owner |
| group | users in the file's group |
| other | everyone else |

### The three rights

| Right | Letter | Number |
|---|---|---|
| read | `r` | 4 |
| write | `w` | 2 |
| execute | `x` | 1 |

`0o754` = owner `rwx` (7), group `r-x` (5), others `r--` (4).

### Python tools

```python
import os, stat
from pathlib import Path

p = Path("secret.txt")
p.write_text("x")
p.chmod(0o600)                           # only owner read/write
print(stat.filemode(p.stat().st_mode))   # '-rw-------'

print(os.access("secret.txt", os.R_OK))  # can I read?
print(os.access("secret.txt", os.X_OK))
```

### Windows

Only the read-only flag really applies (`os.chmod(path, stat.S_IREAD)`).

### Errors

`PermissionError` when access is denied.

### Safe creation

```python
fd = os.open("key.pem", os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
```

---

## 5. Syntax and rules

```text
os.chmod(path, mode)   Path.chmod(mode)   os.access(path, mode)   stat.filemode()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Show

```python
import stat, os
open("m.txt", "w").close()
print(stat.filemode(os.stat("m.txt").st_mode))
```

### Example 2: Read-only

```python
import os, stat
os.chmod("m.txt", stat.S_IREAD)
print(os.access("m.txt", os.W_OK))
os.chmod("m.txt", stat.S_IREAD | stat.S_IWRITE)
```

### Example 3: Executable

```python
from pathlib import Path
p = Path("run.sh")
p.write_text("echo hi")
p.chmod(0o755)
```

### Example 4: Practice

Create a file only the owner can read and write, and verify the mode.

---

## 8. Common mistakes

### Mistake 1: Using `0777` for everything.

### Mistake 2: Octal confusion (`755` vs `0o755`).

### Mistake 3: Assuming Unix permissions on Windows.

---

## 9. Edge cases

### 1. `umask` affects newly created files.

### 2. Directories need `x` to enter.

### 3. Root can bypass permissions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| PermissionError | The error |
| os Module | chmod, access |
| File Metadata | st_mode |
| pathlib Module | Path.chmod |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and set permissions.
- [ ] I write octal numbers correctly.
