---
title: "Text Mode"
type: python-concept
level: 4
topic: 19
tags: [text-mode]
---

## 1. What is it?

**Text mode (`"t"`, the default) reads and writes strings. Python decodes bytes to text when reading and encodes text to bytes when writing, and translates line endings.**

```python
with open("t.txt", "w", encoding="utf-8") as f:
    f.write("café\n")
with open("t.txt", encoding="utf-8") as f:
    print(f.read())
```

---

## 2. Why does it exist?

People work with text, not bytes. Text mode hides the encoding and line-ending details.

---

## 3. When should I use it?

Use it for human-readable files: `.txt`, `.csv`, `.json`, `.py`, logs.

---

## 4. How does it work?

### What text mode does

1. **Encoding:** converts between `str` and bytes (default encoding depends on the system unless you give one).
2. **Newlines:** on reading, `\r\n` and `\r` become `\n` (universal newlines). On writing, `\n` becomes the platform's line ending (unless `newline=` says otherwise).
3. **Buffering:** by line when connected to a terminal.

### Always give encoding

```python
open("a.txt", encoding="utf-8")
```

### Errors

```python
open("a.txt", encoding="utf-8", errors="replace")     # bad bytes become �
open("a.txt", encoding="ascii", errors="ignore")
```

### The object

```python
f = open("a.txt", encoding="utf-8")
print(type(f).__name__)      # TextIOWrapper
print(f.buffer)              # underlying binary buffer
```

### Reading mixed content

Use binary mode when the file is not pure text.

---

## 5. Syntax and rules

```text
open(path, "rt", encoding="utf-8")   # same as "r"
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Unicode

```python
with open("u.txt", "w", encoding="utf-8") as f:
    f.write("नमस्ते\n")
print(open("u.txt", encoding="utf-8").read().strip())
```

### Example 2: Encoding error

```python
try:
    open("u.txt", encoding="ascii").read()
except UnicodeDecodeError:
    print("not ascii")
```

### Example 3: Replace

```python
print(open("u.txt", encoding="ascii", errors="replace").read().strip())
```

### Example 4: Practice

Write a file with accented characters and read it back with two different encodings.

---

## 8. Common mistakes

### Mistake 1: No `encoding` (system-dependent).

### Mistake 2: Mixing encodings across programs.

### Mistake 3: Reading binary files as text.

---

## 9. Edge cases

### 1. Windows default encoding may be a legacy code page (UTF-8 mode can change it).

### 2. `io.TextIOWrapper` wraps a binary buffer.

### 3. Universal newlines apply only to text mode.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Binary Mode | Raw bytes |
| File Encoding | Details |
| Newline Handling | Line endings |
| Encoding and Decoding (Level 02) | Basics |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write text files correctly.
- [ ] I always specify the encoding.
