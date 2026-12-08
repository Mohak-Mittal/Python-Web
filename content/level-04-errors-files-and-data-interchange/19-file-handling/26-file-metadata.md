---
title: "File Metadata"
type: python-concept
level: 4
topic: 19
tags: [file-metadata]
---

## 1. What is it?

**File metadata is information about a file (size, times, type, permissions) rather than its content. Get it with `os.stat()` or `pathlib.Path.stat()`.**

```python
from pathlib import Path

info = Path("notes.txt").stat()
print(info.st_size)
print(info.st_mtime)
```

---

## 2. Why does it exist?

Programs often need to know how big a file is, when it changed and whether it is a file or folder.

---

## 3. When should I use it?

Use it for backups, cleanup scripts, caches and sorting files by date.

---

## 4. How does it work?

### Common values

```python
from pathlib import Path
import datetime

p = Path("notes.txt")
st = p.stat()
print(st.st_size)                                   # bytes
print(datetime.datetime.fromtimestamp(st.st_mtime)) # modified
print(st.st_ctime)                                  # created (Windows) / metadata change (Unix)
print(oct(st.st_mode))                              # type + permissions
```

### Quick checks

```python
p.exists()   p.is_file()   p.is_dir()   p.is_symlink()
import os
os.path.getsize("notes.txt")
os.path.getmtime("notes.txt")
```

### Nicer size

```python
def human(n):
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024:
            return f"{n:.0f} {unit}"
        n /= 1024
    return f"{n:.1f} TB"
```

### Times

`st_atime` (access), `st_mtime` (modify), `st_ctime` (platform-dependent). `st_mtime_ns` has nanosecond precision.

### Set times

```python
os.utime("notes.txt", (atime, mtime))
```

---

## 5. Syntax and rules

```text
Path.stat()   os.stat()   os.path.getsize()   os.path.getmtime()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Size

```python
from pathlib import Path
Path("m.txt").write_text("hello")
print(Path("m.txt").stat().st_size)
```

### Example 2: Modified time

```python
import datetime, os
t = os.path.getmtime("m.txt")
print(datetime.datetime.fromtimestamp(t).year >= 2024)
```

### Example 3: Type checks

```python
p = Path("m.txt")
print(p.is_file(), p.is_dir())
```

### Example 4: Practice

List all files in a folder sorted by modification time, newest first.

---

## 8. Common mistakes

### Mistake 1: Assuming `st_ctime` is creation time on Linux.

### Mistake 2: Timezone confusion (timestamps are seconds since epoch).

### Mistake 3: Races between checking and using files.

---

## 9. Edge cases

### 1. Windows and Unix differ in some fields.

### 2. Symlinks: `stat()` follows, `lstat()` does not.

### 3. Nanosecond fields are more precise.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| File Permissions | `st_mode` |
| os Module | `os.stat` |
| pathlib Module | `Path.stat` |
| datetime (Level 09) | Convert timestamps |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read file size and times.
- [ ] I can check file types.
