---
title: "tell()"
type: python-method
level: 4
topic: 19
tags: [tell]
---

## 1. What is it?

**`tell()` returns the current position of the file pointer.**

```python
with open("t.txt", "rb") as f:
    f.read(5)
    print(f.tell())
```

Output:

```text
5
```

---

## 2. Why does it exist?

You need the position to remember places in a file, report progress and jump back later.

---

## 3. When should I use it?

Use it to save positions (bookmarks) and show progress when reading big files.

---

## 4. How does it work?

```python
import os
size = os.path.getsize("big.bin")
with open("big.bin", "rb") as f:
    while chunk := f.read(65536):
        done = f.tell() / size * 100
        print(f"{done:.0f}%", end="\r")
```

### Bookmarks

```python
with open("log.txt", encoding="utf-8") as f:
    f.readline()
    mark = f.tell()
    f.readline()
    f.seek(mark)          # go back to after the first line
```

### Text mode

The value is an opaque "cookie"; it may not be a simple character count (especially with multi-byte encodings). Use it only with `seek`.

### Binary mode

It is the exact byte offset.

### In append mode

Initially the end of the file.

---

## 5. Syntax and rules

```text
file.tell()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: After writing

```python
with open("tl.txt", "w", encoding="utf-8") as f:
    f.write("hello")
    print(f.tell())
```

### Example 2: Bookmark

```python
with open("tl.txt", encoding="utf-8") as f:
    f.read(2)
    mark = f.tell()
    f.read()
    f.seek(mark)
    print(f.read())
```

### Example 3: Progress

```python
import os
size = os.path.getsize("tl.txt")
with open("tl.txt", "rb") as f:
    f.read()
    print(f.tell() == size)
```

### Example 4: Practice

Print a progress percentage while copying a large file.

---

## 8. Common mistakes

### Mistake 1: Treating the text-mode value as a character index.

### Mistake 2: Using `tell()` while iterating with `for line in f` in old Python (not allowed in 2.x).

### Mistake 3: Forgetting binary mode for exact offsets.

---

## 9. Edge cases

### 1. Text-mode values may be large opaque numbers.

### 2. Valid after `read`, `write` and `seek`.

### 3. Works with `io` buffers too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| seek() | Jump to a position |
| File Pointers | Concept |
| Binary Mode | Exact offsets |
| os.path.getsize | Total size |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `tell()` for positions and progress.
- [ ] I know the text-mode caveat.
