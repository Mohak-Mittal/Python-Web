---
title: "seek()"
type: python-method
level: 4
topic: 19
tags: [seek]
---

## 1. What is it?

**`seek(offset, whence=0)` moves the file pointer to a new position.**

```python
with open("data.bin", "rb") as f:
    f.seek(10)             # 10 bytes from the start
    chunk = f.read(4)
```

---

## 2. Why does it exist?

Random access lets you read or update part of a file without reading all of it.

---

## 3. When should I use it?

Use it to rewind, jump to records and read file tails.

---

## 4. How does it work?

### `whence`

| Value | Meaning | Constant |
|---|---|---|
| `0` | from the start | `os.SEEK_SET` |
| `1` | from the current position | `os.SEEK_CUR` |
| `2` | from the end | `os.SEEK_END` |

```python
import os
with open("data.bin", "rb") as f:
    f.seek(-5, os.SEEK_END)    # last 5 bytes
    print(f.read())
    f.seek(0)                  # start
    f.seek(3, os.SEEK_CUR)     # 3 bytes forward
```

### Text mode limits

In text mode, only `seek(0)`, `seek(0, 2)` and offsets from `tell()` are allowed; nonzero relative seeks raise `io.UnsupportedOperation`.

### Returns

The new absolute position.

### Fixed-size records

```python
RECORD = 20
def read_record(f, n):
    f.seek(n * RECORD)
    return f.read(RECORD)
```

### Tail of a log

```python
def tail(path, n=200):
    with open(path, "rb") as f:
        f.seek(0, 2)
        size = f.tell()
        f.seek(max(0, size - n))
        return f.read().decode("utf-8", errors="replace")
```

---

## 5. Syntax and rules

```text
file.seek(offset, whence)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Rewind

```python
with open("s.txt", "w+", encoding="utf-8") as f:
    f.write("hello")
    f.seek(0)
    print(f.read())
```

### Example 2: From end

```python
import os
with open("s.txt", "rb") as f:
    f.seek(-2, os.SEEK_END)
    print(f.read())
```

### Example 3: Return value

```python
with open("s.txt", "rb") as f:
    print(f.seek(3))
```

### Example 4: Practice

Read the last line of a file efficiently with `seek`.

---

## 8. Common mistakes

### Mistake 1: Relative seeks in text mode.

### Mistake 2: Seeking beyond known data and reading garbage.

### Mistake 3: Forgetting binary mode.

---

## 9. Edge cases

### 1. Seeking past the end then writing makes a gap.

### 2. `SEEK_*` constants live in `os` and `io`.

### 3. Pipes cannot seek.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| tell() | Current position |
| File Pointers | Concept |
| Binary Mode | Needed for relative seeks |
| truncate() | Cut the file |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `seek` in binary mode.
- [ ] I know the text-mode limits.
