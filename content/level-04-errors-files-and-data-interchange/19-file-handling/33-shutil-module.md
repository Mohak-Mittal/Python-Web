---
title: "shutil Module"
type: python-concept
level: 4
topic: 19
tags: [shutil-module]
---

## 1. What is it?

**The `shutil` module offers high-level file operations: copy, move, delete trees, archive and measure disk usage.**

```python
import shutil

shutil.copy("a.txt", "backup/a.txt")
shutil.copytree("project", "project_backup")
shutil.rmtree("old")
```

---

## 2. Why does it exist?

Copying folders and making archives with only `os` is tedious. `shutil` does it in one call.

---

## 3. When should I use it?

Use it for backups, deployment scripts, copying trees and creating zip archives.

---

## 4. How does it work?

### Copy

```python
import shutil

shutil.copy("a.txt", "b.txt")            # file + permission bits
shutil.copy2("a.txt", "b.txt")           # also metadata (times)
shutil.copyfile("a.txt", "b.txt")        # content only
shutil.copytree("src", "dst")            # whole folder (dst must not exist)
shutil.copytree("src", "dst", dirs_exist_ok=True)     # 3.8+
```

### Move and delete

```python
shutil.move("a.txt", "folder/")
shutil.rmtree("folder")
```

### Archives

```python
shutil.make_archive("backup", "zip", "project")          # backup.zip
shutil.unpack_archive("backup.zip", "restore")
```

### Disk and tools

```python
total, used, free = shutil.disk_usage(".")
print(free // 2**30, "GB free")
print(shutil.which("python"))
print(shutil.get_terminal_size())
```

### Ignore patterns

```python
shutil.copytree("src", "dst", ignore=shutil.ignore_patterns("*.pyc", "__pycache__"))
```

### Safety

`rmtree` is permanent; check the path first.

---

## 5. Syntax and rules

```text
shutil.copy()   copytree()   move()   rmtree()   make_archive()   disk_usage()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Copy

```python
import shutil
from pathlib import Path
Path("sh_a.txt").write_text("data")
shutil.copy("sh_a.txt", "sh_b.txt")
print(Path("sh_b.txt").read_text())
```

### Example 2: Archive

```python
import shutil, os
os.makedirs("sh_dir", exist_ok=True)
Path("sh_dir/x.txt").write_text("1")
print(shutil.make_archive("sh_zip", "zip", "sh_dir"))
```

### Example 3: Which

```python
print(shutil.which("python") is not None)
```

### Example 4: Practice

Back up a folder to a timestamped zip file.

---

## 8. Common mistakes

### Mistake 1: `copytree` into an existing folder (error).

### Mistake 2: Deleting with `rmtree` carelessly.

### Mistake 3: Not copying metadata when it matters.

---

## 9. Edge cases

### 1. `copy2` keeps times.

### 2. Archives support zip, tar, gztar, bztar, xztar.

### 3. Large copies may be slow; use progress logic.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| os Module | Basics |
| pathlib Module | Paths |
| Deleting / Renaming Files | Related |
| zipfile (Level 09) | Low-level archives |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can copy, move and archive with `shutil`.
- [ ] I use `rmtree` carefully.
