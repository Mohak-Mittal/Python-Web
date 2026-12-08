---
title: "Absolute Paths"
type: python-concept
level: 4
topic: 19
tags: [absolute-paths]
---

## 1. What is it?

**An absolute path describes a location starting from the root of the file system, so it points to the same place no matter where the program runs.**

```python
from pathlib import Path

p = Path("notes.txt").resolve()
print(p.is_absolute())
```

---

## 2. Why does it exist?

Absolute paths are unambiguous. Relative paths depend on the current working directory.

---

## 3. When should I use it?

Use absolute paths for configuration, logs and when the program may be started from different folders.

---

## 4. How does it work?

### Examples

| System | Absolute path |
|---|---|
| Windows | `C:\Users\Asha\notes.txt` |
| Linux | `/home/asha/notes.txt` |
| macOS | `/Users/asha/notes.txt` |

### Make a path absolute

```python
from pathlib import Path
import os

p = Path("data.txt")
print(p.is_absolute())            # False
print(p.resolve())                # absolute + cleaned (follows symlinks)
print(p.absolute())               # absolute without resolving symlinks
print(os.path.abspath("data.txt"))
```

### Relative to the script, not the working folder

```python
base = Path(__file__).resolve().parent
config = base / "config.json"
```

### Home and temp

```python
print(Path.home())
import tempfile
print(tempfile.gettempdir())
```

### Check

```python
print(os.path.isabs("/usr/bin"))
```

### Portability warning

Hard-coded absolute paths (`C:\Users\Asha\...`) break on other machines. Build them from `Path.home()`, `__file__` or configuration.

---

## 5. Syntax and rules

```text
Path.resolve()   Path.absolute()   Path.home()   os.path.abspath()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Resolve

```python
from pathlib import Path
print(Path(".").resolve().is_absolute())
```

### Example 2: Script folder

```python
from pathlib import Path
base = Path(__file__).resolve().parent if "__file__" in globals() else Path.cwd()
print(base.is_absolute())
```

### Example 3: Home

```python
from pathlib import Path
print(Path.home().is_absolute())
```

### Example 4: Practice

Print the absolute path of the folder your script lives in.

---

## 8. Common mistakes

### Mistake 1: Hard-coded user paths.

### Mistake 2: Mixing absolute and relative assumptions.

### Mistake 3: Forgetting `resolve()` for `..` segments.

---

## 9. Edge cases

### 1. `resolve()` follows symlinks and removes `..`.

### 2. On Windows, a path like `\\server\share` is a UNC absolute path.

### 3. `__file__` may be missing in notebooks.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Relative Paths | The alternative |
| pathlib Module | Path tools |
| File Paths | Overview |
| os Module | `os.path.abspath` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and check absolute paths.
- [ ] I locate files relative to the script.
