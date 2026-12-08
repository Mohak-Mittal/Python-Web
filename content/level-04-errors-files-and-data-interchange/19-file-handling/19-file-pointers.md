---
title: "File Pointers"
type: python-concept
level: 4
topic: 19
tags: [file-pointers]
---

## 1. What is it?

**A file pointer (file position) is the current position in the file where the next read or write happens. It moves as you read and write.**

```python
with open("p.txt", "w+", encoding="utf-8") as f:
    f.write("abcdef")
    print(f.tell())
    f.seek(0)
    print(f.read(3))
    print(f.tell())
```

Output:

```text
6
abc
3
```

---

## 2. Why does it exist?

Files are streams. The pointer remembers how far you have gone.

---

## 3. When should I use it?

Use it to re-read, skip parts, update records and jump to known positions.

---

## 4. How does it work?

### Where it starts

| Mode | Initial position |
|---|---|
| `r`, `w`, `x`, `r+`, `w+` | start (0) |
| `a`, `a+` | end |

### Moving

- `read`, `readline`, `write` advance it.
- `seek(offset, whence)` sets it.
- `tell()` reports it.

### Reading twice

```python
with open("p.txt", encoding="utf-8") as f:
    first = f.read()
    second = f.read()        # '' (pointer at end)
    f.seek(0)
    again = f.read()
```

### Text mode warning

In text mode the position from `tell()` is an opaque number; only values from `tell()` (and 0) should be passed to `seek`.

### Binary mode

Positions are byte offsets, and relative seeks are allowed.

### Append mode

Writes always go to the end, no matter where the pointer is.

---

## 5. Syntax and rules

```text
file.tell()   file.seek(offset, whence=0)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Rewind

```python
with open("p.txt", "r", encoding="utf-8") as f:
    f.read()
    f.seek(0)
    print(f.read(2))
```

### Example 2: Position

```python
with open("p.txt", "rb") as f:
    f.read(4)
    print(f.tell())
```

### Example 3: Overwrite part

```python
with open("p.txt", "r+", encoding="utf-8") as f:
    f.seek(2)
    f.write("XY")
    f.seek(0)
    print(f.read())
```

### Example 4: Practice

Read the last 10 bytes of a file using the pointer.

---

## 8. Common mistakes

### Mistake 1: Reading twice without rewinding.

### Mistake 2: Using arbitrary offsets in text mode.

### Mistake 3: Expecting `a` mode writes at the pointer.

---

## 9. Edge cases

### 1. `seek` past the end is allowed (sparse file).

### 2. `truncate()` cuts at the pointer.

### 3. Pointers are per file object.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| seek() / tell() | The methods |
| Buffering | Buffered position |
| Append Mode | Writes at the end |
| Binary Mode | Byte offsets |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand the file pointer.
- [ ] I can rewind and reposition.
