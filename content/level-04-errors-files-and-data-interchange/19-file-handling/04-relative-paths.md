---
title: "Relative Paths"
type: python-concept
level: 4
topic: 19
tags: [relative-paths]
---

## 1. What is it?

**A relative path describes a location starting from the current working directory (or another base folder).**

```python
open("data/input.txt")        # relative to where the program runs
open("../shared/config.json") # one folder up, then shared/
```

---

## 2. Why does it exist?

Relative paths are short and portable between machines, as long as the folder layout stays the same.

---

## 3. When should I use it?

Use them for project-internal files, but anchor them to a known base (the script folder or project root) to avoid surprises.

---

## 4. How does it work?

### Special parts

| Part | Meaning |
|---|---|
| `file.txt` | file in the current folder |
| `./file.txt` | same |
| `sub/file.txt` | in a subfolder |
| `../file.txt` | in the parent folder |
| `../../file.txt` | two levels up |

### The working directory

```python
import os
print(os.getcwd())
os.chdir("/tmp")           # changes it for the whole program (avoid)
```

### The common trap

A script run from different folders resolves `"data.txt"` differently:

```text
cd project; python app.py          -> project/data.txt
cd ..; python project/app.py       -> ./data.txt (not found!)
```

### Fix: anchor to the script

```python
from pathlib import Path
BASE = Path(__file__).resolve().parent
data = BASE / "data" / "input.txt"
```

### Relative between two paths

```python
from pathlib import Path
print(Path("/a/b/c.txt").relative_to("/a"))      # b/c.txt
import os
print(os.path.relpath("/a/b/c.txt", "/a"))
```

---

## 5. Syntax and rules

```text
Path.cwd()   os.getcwd()   Path.relative_to()   os.path.relpath()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Current folder

```python
from pathlib import Path
print(Path.cwd().is_absolute())
```

### Example 2: relative_to

```python
from pathlib import Path
print(Path("/project/data/a.txt").relative_to("/project"))
```

### Example 3: Anchor

```python
from pathlib import Path
base = Path.cwd()
print((base / "data" / "x.txt").is_absolute())
```

### Example 4: Practice

Make a script that opens a file next to itself regardless of where it is run from.

---

## 8. Common mistakes

### Mistake 1: Assuming the working directory equals the script folder.

### Mistake 2: Changing the working directory with `os.chdir`.

### Mistake 3: Too many `../` segments.

---

## 9. Edge cases

### 1. IDEs may set a different working directory.

### 2. Relative paths in `open()` follow the *process* working directory.

### 3. `os.path.relpath` can fail across Windows drives.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Absolute Paths | The alternative |
| FileNotFoundError | Common symptom |
| pathlib Module | Path.cwd() |
| os Module | getcwd/chdir |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand relative paths and the working directory.
- [ ] I anchor paths to the script.
