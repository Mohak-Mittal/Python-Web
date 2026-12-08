---
title: "write()"
type: python-method
level: 4
topic: 19
tags: [write]
---

## 1. What is it?

**`write()` writes a string (or bytes in binary mode) to a file and returns the number of characters written.**

```python
with open("out.txt", "w", encoding="utf-8") as f:
    count = f.write("Hello\n")
    print(count)
```

Output:

```text
6
```

---

## 2. Why does it exist?

It is the basic way to put data into a file.

---

## 3. When should I use it?

Use it for strings. Combine with f-strings for formatting.

---

## 4. How does it work?

```python
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("Name: Asha\n")
    f.write(f"Age: {21}\n")
    f.write(str(3.14) + "\n")
```

### Rules

- Text mode: `str` only. Binary mode: `bytes` only.
- No automatic newline.
- Returns the number of characters (text) or bytes (binary).
- Data is buffered until flushed or closed.

### Not a string?

```python
f.write(42)              # TypeError
f.write(str(42))         # ok
```

### `print` alternative

```python
print("with newline", file=f)
```

### Writing many lines

```python
for row in rows:
    f.write(f"{row}\n")
```

### Flush

```python
f.write("important")
f.flush()
```

---

## 5. Syntax and rules

```text
file.write(text)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Return value

```python
with open("w.txt", "w", encoding="utf-8") as f:
    print(f.write("abc"))
```

### Example 2: Table

```python
with open("tbl.txt", "w", encoding="utf-8") as f:
    for n in range(1, 4):
        f.write(f"{n} x 5 = {n * 5}\n")
print(open("tbl.txt").read())
```

### Example 3: Binary

```python
with open("b.bin", "wb") as f:
    f.write(bytes([1, 2, 3]))
```

### Example 4: Practice

Write a program that saves a list of names to a file, one per line.

---

## 8. Common mistakes

### Mistake 1: Writing numbers directly.

### Mistake 2: Forgetting `\n`.

### Mistake 3: Not closing the file.

---

## 9. Edge cases

### 1. Returns the count, not the data.

### 2. Large writes may be split by buffering.

### 3. Encoding errors on write.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| writelines() | Many strings |
| print(file=) | Convenient |
| Write Mode | Modes |
| Buffering | Flushing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write text and bytes to files.
- [ ] I remember newlines.
