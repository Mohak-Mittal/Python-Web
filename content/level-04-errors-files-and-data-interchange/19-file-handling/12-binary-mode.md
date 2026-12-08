---
title: "Binary Mode"
type: python-concept
level: 4
topic: 19
tags: [binary-mode]
---

## 1. What is it?

**Binary mode (`"b"`) reads and writes raw bytes instead of text. It is used for images, audio, archives and any non-text data.**

```python
with open("photo.jpg", "rb") as f:
    header = f.read(4)
    print(header)
```

---

## 2. Why does it exist?

Not all files are text. Binary mode avoids any encoding or newline conversion, so bytes are preserved exactly.

---

## 3. When should I use it?

Use it for images, PDFs, ZIP files, executables, pickles and network data.

---

## 4. How does it work?

### Differences

| | Text mode | Binary mode |
|---|---|---|
| Data type | `str` | `bytes` |
| Encoding | applied | none |
| Newlines | translated | untouched |
| Mode | `"r"`, `"w"` | `"rb"`, `"wb"` |

```python
data = bytes([0, 1, 2, 255])
with open("raw.bin", "wb") as f:
    f.write(data)

with open("raw.bin", "rb") as f:
    content = f.read()
print(content, list(content))
```

### Copy a file in chunks

```python
with open("a.bin", "rb") as src, open("b.bin", "wb") as dst:
    while chunk := src.read(64 * 1024):
        dst.write(chunk)
```

### Decode when needed

```python
text = data.decode("utf-8", errors="replace")
```

### Structured binary data

`struct` packs numbers into bytes:

```python
import struct
packed = struct.pack("<I", 258)
print(packed, struct.unpack("<I", packed))
```

### Errors

Writing `str` in binary mode raises `TypeError`.

---

## 5. Syntax and rules

```text
open(path, "rb")   open(path, "wb")   open(path, "ab")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Write and read bytes

```python
with open("b.bin", "wb") as f:
    f.write(b"\x00\x01\xff")
with open("b.bin", "rb") as f:
    print(list(f.read()))
```

### Example 2: Size

```python
import os
print(os.path.getsize("b.bin"))
```

### Example 3: Wrong type

```python
try:
    with open("b.bin", "wb") as f:
        f.write("text")
except TypeError as e:
    print(e)
```

### Example 4: Practice

Copy any file to a new name using binary mode and chunks.

---

## 8. Common mistakes

### Mistake 1: Writing `str` in binary mode.

### Mistake 2: Opening binary files in text mode.

### Mistake 3: Reading huge files at once.

---

## 9. Edge cases

### 1. Lines in binary mode are split on `b'\\n'` only.

### 2. `BufferedReader` provides `peek`.

### 3. Pickle files require binary mode.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Text Mode | Default |
| bytes / bytearray (Level 01) | The data types |
| File Encoding | Text conversion |
| struct | Binary data layout |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write binary files.
- [ ] I can copy files in chunks.
