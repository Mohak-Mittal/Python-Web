---
title: "Buffering"
type: python-concept
level: 4
topic: 19
tags: [buffering]
---

## 1. What is it?

**Buffering means Python collects data in memory and reads or writes it to the disk in larger blocks, which is much faster than touching the disk for every byte.**

```python
with open("big.txt", "w", encoding="utf-8", buffering=1) as f:   # line buffered
    f.write("line\n")
```

---

## 2. Why does it exist?

Disk operations are slow. Buffers reduce the number of system calls.

---

## 3. When should I use it?

Know it to explain why data sometimes does not appear in a file immediately, and when to flush.

---

## 4. How does it work?

### Modes

| `buffering` | Meaning |
|---|---|
| `-1` (default) | Use the default (usually 8 KB, or line-buffered for terminals) |
| `0` | No buffering (binary only) |
| `1` | Line buffered (text only) |
| `n > 1` | Buffer of about `n` bytes |

### Flushing

```python
f.write("data")
f.flush()                      # push to the OS
import os
os.fsync(f.fileno())           # force to disk
```

### When buffers are flushed

- `flush()` or `close()`.
- Buffer full.
- Line ends (line-buffered).
- Program exits normally.

### Crash risk

If the program is killed before flushing, buffered data is lost.

### Logs and live output

```python
print("progress", flush=True)
```

### Layers

`TextIOWrapper` → `BufferedWriter` → raw file. Both layers buffer.

### Unbuffered Python

```text
python -u script.py
```

---

## 5. Syntax and rules

```text
open(..., buffering=...)   f.flush()   os.fsync(f.fileno())
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Flush

```python
f = open("buf.txt", "w", encoding="utf-8")
f.write("hello")
f.flush()
print(open("buf.txt").read())
f.close()
```

### Example 2: Line buffered

```python
with open("lb.txt", "w", buffering=1) as f:
    f.write("a\n")
```

### Example 3: Print flush

```python
import time
print("working...", end="", flush=True)
```

### Example 4: Practice

Show that data may not be visible in a file until flush or close.

---

## 8. Common mistakes

### Mistake 1: Assuming `write()` instantly reaches the disk.

### Mistake 2: Reading a file another process is still writing.

### Mistake 3: Not flushing logs before a crash.

---

## 9. Edge cases

### 1. `fsync` is needed for durability.

### 2. Binary mode allows `buffering=0`.

### 3. Terminals are line-buffered.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| flush Parameter (Level 01) | `print(flush=True)` |
| Closing Files | Flushes automatically |
| open() | Parameter |
| os.fsync | Durable writes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand buffering and flushing.
- [ ] I know the risk of unflushed data.
