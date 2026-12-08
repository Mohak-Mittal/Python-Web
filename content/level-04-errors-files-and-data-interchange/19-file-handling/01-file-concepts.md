---
title: "File Concepts"
type: python-concept
level: 4
topic: 19
tags: [file-concepts]
---

## 1. What is it?

**A file is a named place on storage (disk, SSD) where data is kept permanently. Programs read from files and write to files to remember information.**

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Hello file!\n")

with open("notes.txt", encoding="utf-8") as f:
    print(f.read())
```

---

## 2. Why does it exist?

Variables disappear when a program ends. Files keep data between runs, share data between programs and handle data too large for memory.

---

## 3. When should I use it?

Use files for settings, logs, user data, exports, reports and any information that must survive.

---

## 4. How does it work?

### Two kinds

| Kind | Content | Examples |
|---|---|---|
| Text files | Characters | `.txt`, `.csv`, `.json`, `.py` |
| Binary files | Raw bytes | images, `.pdf`, `.zip`, `.pkl` |

### The steps

1. **Open** the file (get a file object).
2. **Read or write** data.
3. **Close** the file (or use `with`).

### A file object

```python
f = open("notes.txt", encoding="utf-8")
print(type(f))             # <class '_io.TextIOWrapper'>
print(f.name, f.mode, f.closed)
f.close()
```

### Where the data goes

Python writes to a buffer first; data reaches the disk when the buffer is flushed or the file is closed.

### Good habits

- Always use `with`.
- Always give `encoding="utf-8"` for text.
- Handle `FileNotFoundError` and `PermissionError`.

---

## 5. Syntax and rules

```text
open(path, mode, encoding=...)   file.read()   file.write()   file.close()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Write and read

```python
from pathlib import Path
p = Path("demo.txt")
p.write_text("line1\nline2\n", encoding="utf-8")
print(p.read_text(encoding="utf-8"))
```

### Example 2: File object

```python
with open("demo.txt", encoding="utf-8") as f:
    print(f.name, f.closed)
print(f.closed)
```

### Example 3: Missing file

```python
try:
    open("absent.txt")
except FileNotFoundError:
    print("no such file")
```

### Example 4: Practice

Write three lines to a file, then read them back and count the lines.

---

## 8. Common mistakes

### Mistake 1: Not closing files.

### Mistake 2: Forgetting `encoding`.

### Mistake 3: Opening in the wrong mode.

---

## 9. Edge cases

### 1. Data may be lost if the program crashes before flushing.

### 2. Files are limited by permissions and disk space.

### 3. File objects are iterators over lines.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| open() | Opens a file |
| with Statement | Safe closing |
| File Modes | r, w, a, b |
| pathlib | Modern paths |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand text and binary files.
- [ ] I can open, read, write and close.
