---
title: "Renaming Files"
type: python-concept
level: 4
topic: 19
tags: [renaming-files]
---

## 1. What is it?

**Renaming and moving files uses `os.rename()`, `os.replace()`, `Path.rename()` or `shutil.move()`.**

```python
from pathlib import Path

Path("old.txt").rename("new.txt")
```

---

## 2. Why does it exist?

Organising files, archiving results and atomic updates all need renaming and moving.

---

## 3. When should I use it?

Use `shutil.move` for moving between drives, `os.replace` for atomic overwrite on the same drive.

---

## 4. How does it work?

| Task | Code |
|---|---|
| Rename | `Path("a").rename("b")` / `os.rename("a", "b")` |
| Overwrite if exists | `os.replace("a", "b")` / `Path.replace()` |
| Move (any location) | `shutil.move("a", "folder/")` |
| Copy | `shutil.copy("a", "b")` |

```python
import os, shutil
from pathlib import Path

Path("data.txt").write_text("1")
os.rename("data.txt", "data_old.txt")
shutil.move("data_old.txt", "archive/data.txt")     # folder must exist
```

### Differences

- `os.rename` on Windows fails if the target exists; on Unix it overwrites silently.
- `os.replace` overwrites on all platforms.
- `os.rename` works only within the same file system; `shutil.move` copies and deletes across drives.

### Change extension

```python
p = Path("report.txt")
p.rename(p.with_suffix(".md"))
```

### Batch rename

```python
for i, f in enumerate(sorted(Path("photos").glob("*.jpg")), 1):
    f.rename(f.with_name(f"photo_{i:03d}.jpg"))
```

### Errors

`FileNotFoundError`, `FileExistsError`, `PermissionError`, `OSError: Invalid cross-device link`.

---

## 5. Syntax and rules

```text
Path.rename(target)   os.replace(src, dst)   shutil.move(src, dst)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Rename

```python
from pathlib import Path
Path("r1.txt").write_text("x")
Path("r1.txt").rename("r2.txt")
print(Path("r2.txt").exists())
```

### Example 2: Replace

```python
import os
Path("r3.txt").write_text("new")
os.replace("r3.txt", "r2.txt")
print(Path("r2.txt").read_text())
```

### Example 3: Move

```python
import shutil, os
os.makedirs("box", exist_ok=True)
shutil.move("r2.txt", "box/")
print(os.listdir("box"))
```

### Example 4: Practice

Rename all `.txt` files in a folder to `.md`.

---

## 8. Common mistakes

### Mistake 1: Overwriting without noticing.

### Mistake 2: Moving across drives with `os.rename`.

### Mistake 3: Missing destination folders.

---

## 9. Edge cases

### 1. Rename is atomic on the same file system.

### 2. `Path.rename` returns the new `Path` (3.8+).

### 3. Names are case-insensitive on Windows/macOS by default.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| shutil Module | Move and copy |
| Deleting Files | Remove |
| pathlib Module | Path.rename |
| os Module | os.replace |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can rename, replace and move files.
- [ ] I know the cross-drive caveat.
