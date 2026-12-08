---
title: "read()"
type: python-method
level: 4
topic: 19
tags: [read]
---

## 1. What is it?

**`read()` reads the content of a file and returns it as a string (or bytes in binary mode).**

```python
with open("notes.txt", encoding="utf-8") as f:
    all_text = f.read()
    print(len(all_text))
```

---

## 2. Why does it exist?

It is the quickest way to get the whole content of a small file.

---

## 3. When should I use it?

Use `read()` for small files. For big files read in chunks or line by line.

---

## 4. How does it work?

```python
with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("abcdef")

with open("demo.txt", encoding="utf-8") as f:
    print(f.read(2))       # 'ab'  (first 2 characters)
    print(f.read(2))       # 'cd'
    print(f.read())        # 'ef'  (the rest)
    print(repr(f.read()))  # ''    (end of file)
```

### Parameters

| Parameter | Meaning |
|---|---|
| `size=-1` | Maximum characters (text) or bytes (binary). Negative or omitted: everything |

### The pointer moves

Each read continues from where the last stopped. Use `seek(0)` to go back.

### End of file

An empty string (or `b""`) means end of file.

### Chunk loop

```python
with open("big.txt", encoding="utf-8") as f:
    while chunk := f.read(4096):
        process(chunk)
```

### Pathlib shortcut

```python
from pathlib import Path
text = Path("notes.txt").read_text(encoding="utf-8")
data = Path("img.png").read_bytes()
```

---

## 5. Syntax and rules

```text
file.read(size=-1)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: All

```python
from pathlib import Path
Path("rd.txt").write_text("line1\nline2", encoding="utf-8")
print(Path("rd.txt").read_text(encoding="utf-8"))
```

### Example 2: Parts

```python
with open("rd.txt", encoding="utf-8") as f:
    print(f.read(5), "|", f.read())
```

### Example 3: Word count

```python
with open("rd.txt", encoding="utf-8") as f:
    print(len(f.read().split()))
```

### Example 4: Practice

Read a file in chunks of 10 characters and print each chunk.

---

## 8. Common mistakes

### Mistake 1: Reading huge files completely.

### Mistake 2: Reading twice without `seek(0)`.

### Mistake 3: Mixing text and binary expectations.

---

## 9. Edge cases

### 1. `size` counts characters in text mode (bytes in binary).

### 2. May return fewer characters than requested at the end.

### 3. Stripping needed to remove the trailing newline.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| readline() / readlines() | Other reading methods |
| seek() | Move the pointer |
| Buffering | Performance |
| pathlib read_text | Shortcut |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read whole files and chunks.
- [ ] I understand the file pointer.
