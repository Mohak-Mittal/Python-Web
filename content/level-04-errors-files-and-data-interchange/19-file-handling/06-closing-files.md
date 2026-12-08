---
title: "Closing Files"
type: python-concept
level: 4
topic: 19
tags: [closing-files]
---

## 1. What is it?

**Closing a file releases the resources it holds and makes sure buffered data is written to disk. Use `with` to do it automatically.**

```python
f = open("log.txt", "w", encoding="utf-8")
f.write("started\n")
f.close()
print(f.closed)
```

---

## 2. Why does it exist?

Operating systems limit open files, writes may sit in a buffer, and files can stay locked (especially on Windows) until closed.

---

## 3. When should I use it?

Always close files. Prefer `with`, which closes even when an error occurs.

---

## 4. How does it work?

### Three ways

```python
# 1) with (best)
with open("a.txt", "w", encoding="utf-8") as f:
    f.write("x")

# 2) try/finally
f = open("a.txt", encoding="utf-8")
try:
    data = f.read()
finally:
    f.close()

# 3) manual close (easy to forget)
f = open("a.txt", encoding="utf-8")
data = f.read()
f.close()
```

### Flush without closing

```python
f.flush()           # push buffered data to the OS
import os
os.fsync(f.fileno())   # ask the OS to write to disk
```

### Check

```python
print(f.closed)
f.close()           # closing twice is harmless
```

### After closing

```python
# f.read()   # ValueError: I/O operation on closed file
```

### Garbage collection

Python may close files when objects are freed, but do not rely on it (`ResourceWarning`).

---

## 5. Syntax and rules

```text
f.close()   f.closed   f.flush()   with open(...) as f:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: with

```python
with open("tmp.txt", "w", encoding="utf-8") as f:
    f.write("data")
print(f.closed)
```

### Example 2: try/finally

```python
f = open("tmp.txt", encoding="utf-8")
try:
    print(f.read())
finally:
    f.close()
```

### Example 3: Closed file error

```python
try:
    f.read()
except ValueError as e:
    print(e)
```

### Example 4: Practice

Write a function that appends a line to a log file and guarantees the file is closed.

---

## 8. Common mistakes

### Mistake 1: Forgetting `close()`.

### Mistake 2: Using a file after the `with` block.

### Mistake 3: Relying on garbage collection.

---

## 9. Edge cases

### 1. `close()` is idempotent.

### 2. Data in buffers may be lost if the program crashes before closing.

### 3. `ResourceWarning` appears for unclosed files with `-X dev`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| with Statement | Automatic closing |
| Buffering | What close flushes |
| Context Managers (Level 06) | How `with` works |
| open() | Returns the object |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I always close files, preferably with `with`.
- [ ] I know `flush` and `fsync`.
