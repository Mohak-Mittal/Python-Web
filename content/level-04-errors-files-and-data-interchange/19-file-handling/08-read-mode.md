---
title: "Read Mode"
type: python-concept
level: 4
topic: 19
tags: [read-mode]
---

## 1. What is it?

**Read mode (`"r"`, the default) opens an existing file for reading only.**

```python
with open("notes.txt", "r", encoding="utf-8") as f:
    print(f.read())
```

---

## 2. Why does it exist?

Reading must never change the file, and failing loudly for a missing file protects you from silent mistakes.

---

## 3. When should I use it?

Use it whenever you only need data from a file.

---

## 4. How does it work?

- The pointer starts at the beginning.
- The file must exist: `FileNotFoundError` otherwise.
- Writing raises `io.UnsupportedOperation`.

```python
with open("notes.txt", encoding="utf-8") as f:       # "r" is the default
    first = f.readline()
    rest = f.read()
```

### Ways to read

```python
f.read()          # everything as one string
f.read(10)        # up to 10 characters
f.readline()      # one line
f.readlines()     # list of lines
for line in f:    # lazy, memory-friendly
    ...
```

### Handle missing files

```python
try:
    with open("settings.txt", encoding="utf-8") as f:
        settings = f.read()
except FileNotFoundError:
    settings = ""
```

### Large files

Iterate line by line instead of `read()`.

```python
with open("big.log", encoding="utf-8") as f:
    errors = sum(1 for line in f if "ERROR" in line)
```

---

## 5. Syntax and rules

```text
open(path, "r")   open(path)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Read a file

```python
from pathlib import Path
Path("r.txt").write_text("a\nb\n", encoding="utf-8")
with open("r.txt", encoding="utf-8") as f:
    print(f.read())
```

### Example 2: Line by line

```python
with open("r.txt", encoding="utf-8") as f:
    for n, line in enumerate(f, 1):
        print(n, line.rstrip())
```

### Example 3: Error

```python
try:
    open("none.txt")
except FileNotFoundError as e:
    print(e.filename)
```

### Example 4: Practice

Read a file and print only the lines that contain a word.

---

## 8. Common mistakes

### Mistake 1: Reading a huge file with `read()`.

### Mistake 2: Not handling `FileNotFoundError`.

### Mistake 3: Trying to write in read mode.

---

## 9. Edge cases

### 1. Trailing newline is kept in each line.

### 2. Default encoding depends on the system.

### 3. Reading past the end returns empty strings.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| File Modes | Overview |
| read() / readline() / readlines() | Reading methods |
| Text Mode | Default |
| Write Mode | Writing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read files in several ways.
- [ ] I handle missing files.
