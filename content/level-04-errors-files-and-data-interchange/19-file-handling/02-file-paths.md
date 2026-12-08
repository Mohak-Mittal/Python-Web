---
title: "File Paths"
type: python-concept
level: 4
topic: 19
tags: [file-paths]
---

## 1. What is it?

**A file path is the text that tells your computer where a file or folder is, like `C:\Users\Asha\notes.txt` or `/home/asha/notes.txt`.**

```python
from pathlib import Path

p = Path("data") / "report.txt"
print(p)
print(p.name, p.suffix, p.parent)
```

Output:

```text
data/report.txt
report.txt .txt data
```

---

## 2. Why does it exist?

Every file operation needs a path. Paths differ between Windows and Linux/macOS, so Python gives portable tools.

---

## 3. When should I use it?

Use `pathlib.Path` to build, inspect and use paths in a portable way.

---

## 4. How does it work?

### Parts of a path

```python
from pathlib import PurePosixPath
p = PurePosixPath("/home/asha/docs/report.final.txt")
print(p.parts)       # ('/', 'home', 'asha', 'docs', 'report.final.txt')
print(p.name)        # report.final.txt
print(p.stem)        # report.final
print(p.suffix)      # .txt
print(p.suffixes)    # ['.final', '.txt']
print(p.parent)      # /home/asha/docs
```

### Separators

| System | Separator |
|---|---|
| Windows | `\` (also accepts `/`) |
| Linux / macOS | `/` |

### Never build paths with string `+`

```python
# bad
path = folder + "/" + name
# good
path = Path(folder) / name
import os
path2 = os.path.join(folder, name)
```

### Raw strings for Windows

```python
p = r"C:\Users\Asha\notes.txt"
```

### Special names

`.` (here), `..` (parent), `~` (home; use `Path.home()`).

---

## 5. Syntax and rules

```text
Path("folder") / "file.txt"
os.path.join("folder", "file.txt")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Join

```python
from pathlib import Path
print(Path("a") / "b" / "c.txt")
```

### Example 2: Parts

```python
p = Path("docs/archive.tar.gz")
print(p.stem, p.suffix, p.suffixes)
```

### Example 3: Change extension

```python
print(Path("report.txt").with_suffix(".md"))
```

### Example 4: Practice

Build the path to a file called `log.txt` inside a `logs` folder inside your home directory.

---

## 8. Common mistakes

### Mistake 1: Hard-coding `\\` or `/`.

### Mistake 2: Forgetting raw strings in Windows paths.

### Mistake 3: String concatenation for paths.

---

## 9. Edge cases

### 1. Windows paths are case-insensitive.

### 2. `PurePath` works without touching the disk.

### 3. Paths with spaces are fine in Python (quotes needed only in shells).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Absolute Paths | Full paths |
| Relative Paths | Paths from here |
| pathlib Module | The tool |
| os Module | `os.path` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build and inspect paths.
- [ ] I avoid manual separators.
