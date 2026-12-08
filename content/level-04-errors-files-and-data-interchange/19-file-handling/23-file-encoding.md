---
title: "File Encoding"
type: python-concept
level: 4
topic: 19
tags: [file-encoding]
---

## 1. What is it?

**File encoding is the rule used to convert text characters to bytes when writing and bytes to characters when reading. Always specify it for text files: `encoding="utf-8"`.**

```python
with open("u.txt", "w", encoding="utf-8") as f:
    f.write("café ☕")
with open("u.txt", encoding="utf-8") as f:
    print(f.read())
```

---

## 2. Why does it exist?

The same bytes mean different characters in different encodings. A wrong encoding gives garbled text or errors.

---

## 3. When should I use it?

Use UTF-8 for new files. Use the right legacy encoding only when reading old data.

---

## 4. How does it work?

### Common encodings

| Name | Notes |
|---|---|
| `utf-8` | Universal, default for the web |
| `utf-8-sig` | UTF-8 with BOM (Excel) |
| `ascii` | English only |
| `latin-1` / `cp1252` | Western Europe / Windows |
| `utf-16` | 2 or 4 bytes per character |

### Errors parameter

```python
open("x.txt", encoding="utf-8", errors="strict")       # default: raise
open("x.txt", encoding="utf-8", errors="replace")      # �
open("x.txt", encoding="utf-8", errors="ignore")       # drop
open("x.txt", encoding="utf-8", errors="backslashreplace")
```

### Detect problems

```python
try:
    open("data.txt", encoding="utf-8").read()
except UnicodeDecodeError as e:
    print("not utf-8:", e.reason)
```

### BOM

```python
open("excel.csv", encoding="utf-8-sig")      # strips the BOM when reading
```

### Default encoding

```python
import locale, sys
print(locale.getpreferredencoding(False))
print(sys.getfilesystemencoding())
```

Python 3.15 is expected to make UTF-8 the default everywhere; do not rely on it yet.

### UTF-8 mode

```text
python -X utf8 script.py
```

---

## 5. Syntax and rules

```text
open(path, encoding="utf-8", errors="strict")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Round trip

```python
with open("e.txt", "w", encoding="utf-8") as f:
    f.write("नमस्ते")
print(open("e.txt", encoding="utf-8").read())
```

### Example 2: Wrong encoding

```python
try:
    open("e.txt", encoding="ascii").read()
except UnicodeDecodeError:
    print("decode error")
```

### Example 3: Replace

```python
print(open("e.txt", encoding="ascii", errors="replace").read())
```

### Example 4: Practice

Write the same text with UTF-8 and UTF-16 and compare the file sizes.

---

## 8. Common mistakes

### Mistake 1: Relying on the system default.

### Mistake 2: Using `errors="ignore"` silently.

### Mistake 3: BOM surprises.

---

## 9. Edge cases

### 1. Windows and Linux defaults may differ.

### 2. UTF-8 is variable length.

### 3. Mixing encodings in one file corrupts it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Encoding and Decoding (Level 02) | Basics |
| Text Mode | Applies encodings |
| UnicodeError | Errors |
| csv / json | Also need encodings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I always set `encoding="utf-8"`.
- [ ] I can handle decoding errors.
