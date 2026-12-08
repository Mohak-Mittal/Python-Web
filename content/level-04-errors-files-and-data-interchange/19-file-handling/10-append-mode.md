---
title: "Append Mode"
type: python-concept
level: 4
topic: 19
tags: [append-mode]
---

## 1. What is it?

**Append mode (`"a"`) opens a file for writing at the end. Existing content is kept, and the file is created if it does not exist.**

```python
with open("log.txt", "a", encoding="utf-8") as f:
    f.write("new entry\n")
```

---

## 2. Why does it exist?

Logs, histories and growing data files should only add to what is already there.

---

## 3. When should I use it?

Use it for logs, audit trails and collecting results across runs.

---

## 4. How does it work?

- Writes always go to the **end**, even after `seek()`.
- File created if missing.
- `"a+"` also allows reading.

```python
from datetime import datetime

def log(message):
    with open("app.log", "a", encoding="utf-8") as f:
        f.write(f"{datetime.now():%Y-%m-%d %H:%M:%S} {message}\n")

log("started")
log("finished")
```

### Newline

Add `"\n"` yourself. A file without a trailing newline will join the first appended text to the last line.

### Concurrent appends

Appends of small writes are mostly safe on POSIX, but use the `logging` module or locks for real programs.

### Rotating logs

`logging.handlers.RotatingFileHandler` limits file size.

---

## 5. Syntax and rules

```text
open(path, "a", encoding="utf-8")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Two runs

```python
for text in ("one", "two"):
    with open("ap.txt", "a", encoding="utf-8") as f:
        f.write(text + "\n")
print(open("ap.txt").read())
```

### Example 2: Log helper

```python
def note(msg):
    with open("notes.log", "a", encoding="utf-8") as f:
        print(msg, file=f)
note("hello")
```

### Example 3: Count lines

```python
print(sum(1 for _ in open("ap.txt")))
```

### Example 4: Practice

Write a program that appends the current date to a history file each time it runs.

---

## 8. Common mistakes

### Mistake 1: Forgetting the newline.

### Mistake 2: Using `w` instead of `a`.

### Mistake 3: Expecting `seek` to change where appends go.

---

## 9. Edge cases

### 1. Appending to a missing file creates it.

### 2. Text appended may need encoding consistency.

### 3. Large logs need rotation.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Write Mode | Overwrite |
| logging (Level 09) | Real logging |
| File Pointers | `a` always writes at the end |
| File Modes | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can append to files.
- [ ] I know it never erases data.
