---
title: "Write Mode"
type: python-concept
level: 4
topic: 19
tags: [write-mode]
---

## 1. What is it?

**Write mode (`"w"`) opens a file for writing. If the file exists, its old content is erased; if not, it is created.**

```python
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("first line\n")
    f.write("second line\n")
```

---

## 2. Why does it exist?

Creating or replacing output (reports, exports, results) is a common task.

---

## 3. When should I use it?

Use it when you want to start fresh. Use append mode to keep old content.

---

## 4. How does it work?

- File is **truncated** immediately on opening.
- Pointer starts at the beginning.
- `write()` needs strings in text mode (bytes in binary mode).
- Reading raises `io.UnsupportedOperation`.

```python
with open("report.txt", "w", encoding="utf-8") as f:
    f.write("Title\n")
    f.writelines(["a\n", "b\n"])
    print("with print", file=f)
```

### Numbers must be converted

```python
f.write(str(42))                 # not f.write(42)
f.write(f"{3.14:.2f}\n")
```

### Protect against accidental overwrite

```python
from pathlib import Path
if Path("report.txt").exists():
    raise SystemExit("refusing to overwrite")
# or use mode "x"
```

### Safe replace (atomic write)

```python
import os, tempfile
from pathlib import Path

def write_atomic(path, text):
    path = Path(path)
    with tempfile.NamedTemporaryFile("w", delete=False, dir=path.parent, encoding="utf-8") as tmp:
        tmp.write(text)
    os.replace(tmp.name, path)
```

---

## 5. Syntax and rules

```text
open(path, "w", encoding="utf-8")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Create

```python
with open("w.txt", "w", encoding="utf-8") as f:
    f.write("hello\n")
print(open("w.txt").read())
```

### Example 2: Erase

```python
with open("w.txt", "w", encoding="utf-8") as f:
    pass
print(repr(open("w.txt").read()))
```

### Example 3: Print into a file

```python
with open("w.txt", "w", encoding="utf-8") as f:
    print("via print", file=f)
```

### Example 4: Practice

Write the multiplication table of 7 to a text file.

---

## 8. Common mistakes

### Mistake 1: Overwriting important files.

### Mistake 2: Writing non-strings.

### Mistake 3: Forgetting newlines.

---

## 9. Edge cases

### 1. The old content is gone even if the program crashes right after opening.

### 2. Directories must exist.

### 3. Encoding errors on unusual characters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Append Mode | Keep data |
| Exclusive Creation Mode | Never overwrite |
| write() / writelines() | Methods |
| File Modes | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write files safely.
- [ ] I know `w` truncates.
