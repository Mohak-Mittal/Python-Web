---
title: "Temporary Files"
type: python-concept
level: 4
topic: 19
tags: [temporary-files]
---

## 1. What is it?

**Temporary files and folders are created for short-term use and are deleted automatically. Python's `tempfile` module makes them safely.**

```python
import tempfile

with tempfile.TemporaryDirectory() as folder:
    print(folder)
    # work with files here
# folder is deleted here
```

---

## 2. Why does it exist?

Programs often need scratch space without clashing with other files or leaving clutter.

---

## 3. When should I use it?

Use it for intermediate data, downloads, tests and atomic writes.

---

## 4. How does it work?

### Tools

| Tool | Use |
|---|---|
| `TemporaryFile()` | Anonymous file, deleted on close |
| `NamedTemporaryFile()` | File with a name (can be passed to other programs) |
| `TemporaryDirectory()` | Folder removed with its contents |
| `mkstemp()`, `mkdtemp()` | Low-level (you must delete) |
| `gettempdir()` | Location of the temp folder |
| `SpooledTemporaryFile` | Stays in memory until large |

```python
import tempfile

with tempfile.NamedTemporaryFile("w+", suffix=".txt", delete=False, encoding="utf-8") as tmp:
    tmp.write("data")
    print(tmp.name)

with tempfile.TemporaryFile("w+") as f:
    f.write("abc")
    f.seek(0)
    print(f.read())
```

### Safety

Names are random and files are created securely, avoiding the guessable-name problem.

### Windows note

A `NamedTemporaryFile` cannot be opened again by name while open (use `delete=False` or close first).

### Prefix, suffix, folder

```python
tempfile.NamedTemporaryFile(prefix="job_", suffix=".log", dir=".")
```

### Atomic write pattern

Write to a temp file in the destination folder, then `os.replace` it.

---

## 5. Syntax and rules

```text
tempfile.TemporaryDirectory()   NamedTemporaryFile()   TemporaryFile()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Temp directory

```python
import tempfile, os
with tempfile.TemporaryDirectory() as d:
    path = os.path.join(d, "a.txt")
    open(path, "w").write("hi")
    print(os.listdir(d))
print(os.path.exists(d))
```

### Example 2: In-memory then disk

```python
import tempfile
with tempfile.SpooledTemporaryFile(max_size=1024, mode="w+") as f:
    f.write("small")
    f.seek(0)
    print(f.read())
```

### Example 3: Temp location

```python
import tempfile
print(tempfile.gettempdir() != "")
```

### Example 4: Practice

Write intermediate results to a temporary file, read them back, and make sure no file remains.

---

## 8. Common mistakes

### Mistake 1: Making your own temp names with `random`.

### Mistake 2: Forgetting to delete `mkstemp` files.

### Mistake 3: Reopening `NamedTemporaryFile` on Windows.

---

## 9. Edge cases

### 1. Temp folder cleanup is not guaranteed after crashes.

### 2. `TemporaryFile` has no name on Unix.

### 3. `dir=` places files on the same drive for atomic replace.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Deleting Files | Cleanup |
| with Statement | Auto cleanup |
| File Locking Concepts | Related |
| pytest tmp_path (Level 10) | Testing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create temporary files and folders safely.
- [ ] I know their cleanup rules.
