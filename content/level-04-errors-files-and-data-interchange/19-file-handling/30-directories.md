---
title: "Directories"
type: python-concept
level: 4
topic: 19
tags: [directories]
---

## 1. What is it?

**A directory (folder) holds files and other directories. Python can create, list, walk and remove them.**

```python
from pathlib import Path

Path("reports/2025").mkdir(parents=True, exist_ok=True)
for item in Path("reports").iterdir():
    print(item)
```

---

## 2. Why does it exist?

Organising data means working with folders: creating output folders, scanning for files, cleaning up.

---

## 3. When should I use it?

Use `pathlib` for most directory work and `os.walk` or `Path.rglob` for recursive scans.

---

## 4. How does it work?

### Create

```python
from pathlib import Path
import os

Path("a").mkdir()                              # error if exists
Path("a/b/c").mkdir(parents=True, exist_ok=True)
os.makedirs("x/y", exist_ok=True)
```

### List

```python
for p in Path(".").iterdir():                  # entries
    print(p.name, p.is_dir())
print(os.listdir("."))                         # names only
```

### Search with patterns

```python
list(Path(".").glob("*.txt"))                  # this folder
list(Path(".").rglob("*.py"))                  # recursive
```

### Walk a tree

```python
for root, dirs, files in os.walk("project"):
    for name in files:
        print(os.path.join(root, name))
```

### Current directory

```python
print(os.getcwd(), Path.cwd())
```

### Remove

```python
Path("a/b/c").rmdir()                          # empty only
import shutil
shutil.rmtree("a")                             # everything
```

### Scan efficiently

```python
with os.scandir(".") as it:
    for entry in it:
        print(entry.name, entry.is_file())
```

---

## 5. Syntax and rules

```text
Path.mkdir()   Path.iterdir()   Path.glob()   os.walk()   os.scandir()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Create nested

```python
from pathlib import Path
Path("out/data").mkdir(parents=True, exist_ok=True)
print(Path("out/data").is_dir())
```

### Example 2: Count files

```python
print(sum(1 for p in Path(".").iterdir() if p.is_file()) >= 0)
```

### Example 3: Find by extension

```python
print([p.name for p in Path(".").glob("*.txt")][:2])
```

### Example 4: Practice

Print every `.py` file below the current folder with its size.

---

## 8. Common mistakes

### Mistake 1: `mkdir` without `parents=True`.

### Mistake 2: Deleting non-empty folders with `rmdir`.

### Mistake 3: Assuming a fixed order from `iterdir`.

---

## 9. Edge cases

### 1. Order of entries is arbitrary.

### 2. Hidden files start with `.` on Unix.

### 3. `scandir` is faster than `listdir` + `stat`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pathlib Module | Tools |
| os Module | os.walk |
| shutil Module | rmtree/copytree |
| File Paths | Path basics |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create, list and walk directories.
- [ ] I use `parents=True, exist_ok=True`.
