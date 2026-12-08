---
title: "Deleting Files"
type: python-concept
level: 4
topic: 19
tags: [deleting-files]
---

## 1. What is it?

**Deleting files removes them from the file system. Use `os.remove()`, `Path.unlink()` for files and `shutil.rmtree()` for folders.**

```python
from pathlib import Path

p = Path("old.txt")
p.unlink(missing_ok=True)
```

---

## 2. Why does it exist?

Programs clean up temporary files, old logs and outputs.

---

## 3. When should I use it?

Delete carefully: there is usually no recycle bin.

---

## 4. How does it work?

### Tools

| Task | Code |
|---|---|
| Delete one file | `os.remove(p)` / `Path(p).unlink()` |
| Delete an empty folder | `os.rmdir(p)` / `Path(p).rmdir()` |
| Delete a folder and contents | `shutil.rmtree(p)` |
| Ignore missing | `Path(p).unlink(missing_ok=True)` (3.8+) |

```python
import os, shutil
from pathlib import Path

os.remove("a.txt")
Path("b.txt").unlink()
shutil.rmtree("old_folder")
```

### Errors

`FileNotFoundError`, `PermissionError`, `IsADirectoryError` (using `remove` on a folder), `OSError: Directory not empty`.

### Safer habits

1. Print what will be deleted first (dry run).
2. Delete only inside a known folder.
3. Use `send2trash` (third party) to send to the recycle bin.

```python
def delete_old(folder, days):
    import time
    cutoff = time.time() - days * 86400
    for f in Path(folder).glob("*.log"):
        if f.stat().st_mtime < cutoff:
            print("deleting", f)
            f.unlink()
```

### Windows

A file that is open elsewhere cannot be deleted (`PermissionError`).

---

## 5. Syntax and rules

```text
os.remove(path)   Path.unlink(missing_ok=False)   os.rmdir()   shutil.rmtree()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Create and delete

```python
from pathlib import Path
p = Path("tmp_del.txt")
p.write_text("x")
p.unlink()
print(p.exists())
```

### Example 2: Missing ok

```python
Path("nope.txt").unlink(missing_ok=True)
print("no error")
```

### Example 3: Folder

```python
import shutil, os
os.makedirs("trash_dir/sub", exist_ok=True)
shutil.rmtree("trash_dir")
print(os.path.exists("trash_dir"))
```

### Example 4: Practice

Write a script that deletes `.tmp` files older than 7 days after printing them.

---

## 8. Common mistakes

### Mistake 1: Deleting the wrong path.

### Mistake 2: Using `remove` on a directory.

### Mistake 3: No dry run.

---

## 9. Edge cases

### 1. `os.unlink` is the same as `os.remove`.

### 2. `rmtree` can follow dangerous paths; check first.

### 3. Deleted files are not recoverable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Directories | Folders |
| shutil Module | rmtree |
| pathlib Module | unlink |
| PermissionError | Common error |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can delete files and folders.
- [ ] I use dry runs.
