---
title: "open()"
type: python-function
level: 4
topic: 19
tags: [open]
---

## 1. What is it?

**`open()` opens a file and returns a file object that you can read from or write to.**

```python
f = open("notes.txt", "r", encoding="utf-8")
text = f.read()
f.close()
```

---

## 2. Why does it exist?

It is the gateway to all file reading and writing in Python.

---

## 3. When should I use it?

Use `open()` inside a `with` block so the file is closed automatically.

---

## 4. How does it work?

### Signature

```text
open(file, mode='r', buffering=-1, encoding=None, errors=None, newline=None, closefd=True, opener=None)
```

| Parameter | Meaning |
|---|---|
| `file` | Path (str or `Path`) or file descriptor |
| `mode` | `'r'`, `'w'`, `'a'`, `'x'`, plus `'b'`, `'t'`, `'+'` |
| `encoding` | Text encoding (use `"utf-8"`) |
| `errors` | `'strict'`, `'replace'`, `'ignore'` |
| `newline` | Line ending handling |
| `buffering` | `0`, `1`, or buffer size |

### Return types

- Text mode: `io.TextIOWrapper`
- Binary: `io.BufferedReader` / `io.BufferedWriter`

### Typical use

```python
with open("data.txt", encoding="utf-8") as f:
    for line in f:
        print(line.rstrip())
```

### Errors

`FileNotFoundError`, `PermissionError`, `IsADirectoryError`, `UnicodeDecodeError`.

### Attributes

```python
print(f.name, f.mode, f.encoding, f.closed)
```

---

## 5. Syntax and rules

```text
open(path, mode="r", encoding="utf-8")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Read all

```python
with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("hi\n")
with open("demo.txt", encoding="utf-8") as f:
    print(f.read().strip())
```

### Example 2: Attributes

```python
with open("demo.txt", encoding="utf-8") as f:
    print(f.mode, f.encoding)
```

### Example 3: Path object

```python
from pathlib import Path
with open(Path("demo.txt"), encoding="utf-8") as f:
    print(len(f.read()))
```

### Example 4: Practice

Open a file in write mode, add three lines and open it again to print them with line numbers.

---

## 8. Common mistakes

### Mistake 1: Not closing the file.

### Mistake 2: Omitting `encoding`.

### Mistake 3: Using `"w"` on a file you want to keep.

---

## 9. Edge cases

### 1. `open` is an alias of `io.open` in Python 3.

### 2. `closefd` and `opener` are for advanced use.

### 3. File objects are context managers.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| File Modes | Mode strings |
| with Statement | Closing |
| Closing Files | Why |
| pathlib | `Path.open()` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `open()` with the key parameters.
- [ ] I know the return type.
