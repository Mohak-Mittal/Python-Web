---
title: "Exclusive Creation Mode"
type: python-concept
level: 4
topic: 19
tags: [exclusive-creation-mode]
---

## 1. What is it?

**Exclusive creation mode (`"x"`) creates a new file and fails with `FileExistsError` if the file already exists.**

```python
try:
    with open("config.json", "x", encoding="utf-8") as f:
        f.write("{}")
except FileExistsError:
    print("config already exists")
```

---

## 2. Why does it exist?

It prevents accidental overwriting and avoids race conditions between checking and creating a file.

---

## 3. When should I use it?

Use it for lock files, unique outputs and "create only if missing" logic.

---

## 4. How does it work?

```python
# not safe (race condition):
import os
if not os.path.exists("lock"):
    open("lock", "w").close()       # someone could create it in between

# safe:
try:
    open("lock", "x").close()
except FileExistsError:
    print("another process holds the lock")
```

### Variants

`"xb"` for binary, `"x+"` for create + read/write.

### Pathlib

```python
from pathlib import Path
Path("a.txt").touch(exist_ok=False)     # FileExistsError if present
```

### Unique file names

```python
import uuid
name = f"report-{uuid.uuid4().hex}.txt"
with open(name, "x", encoding="utf-8") as f:
    f.write("data")
```

### Temporary files

Prefer `tempfile` for temporary data.

---

## 5. Syntax and rules

```text
open(path, "x")   Path.touch(exist_ok=False)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Create once

```python
import os
if os.path.exists("once.txt"): os.remove("once.txt")
with open("once.txt", "x") as f:
    f.write("created")
try:
    open("once.txt", "x")
except FileExistsError:
    print("already there")
```

### Example 2: Lock file

```python
def acquire(name):
    try:
        open(name, "x").close()
        return True
    except FileExistsError:
        return False
```

### Example 3: Pathlib

```python
from pathlib import Path
p = Path("flag.txt")
p.unlink(missing_ok=True)
p.touch(exist_ok=False)
print(p.exists())
```

### Example 4: Practice

Write a function that saves results to the first unused file name `result_1.txt`, `result_2.txt`, ...

---

## 8. Common mistakes

### Mistake 1: Checking `exists()` then opening (race condition).

### Mistake 2: Forgetting to handle `FileExistsError`.

### Mistake 3: Using it for files you intend to update.

---

## 9. Edge cases

### 1. Available since Python 3.3.

### 2. Atomic on most file systems.

### 3. Lock files may remain after crashes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Write Mode | Overwriting |
| FileExistsError (OSError subclass) | Error |
| File Locking Concepts | Lock files |
| tempfile | Temporary files |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create files without overwriting.
- [ ] I know the race-condition risk.
