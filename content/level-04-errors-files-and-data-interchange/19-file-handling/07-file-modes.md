---
title: "File Modes"
type: python-concept
level: 4
topic: 19
tags: [file-modes]
---

## 1. What is it?

**The file mode is a string passed to `open()` that says how to use the file: read, write, append, create, text or binary.**

```python
open("a.txt", "r")      # read (default)
open("a.txt", "w")      # write (erases first)
open("a.txt", "a")      # append
open("a.txt", "rb")     # read binary
```

---

## 2. Why does it exist?

The mode tells Python (and the operating system) what you intend, preventing accidental changes.

---

## 3. When should I use it?

Choose the safest mode for your task. Use `"r"` unless you need to write.

---

## 4. How does it work?

| Mode | Meaning | File must exist? | Existing data |
|---|---|---|---|
| `r` | read | yes | kept |
| `w` | write | no (created) | **erased** |
| `a` | append | no (created) | kept, add at end |
| `x` | create new | must **not** exist | n/a |
| `r+` | read and write | yes | kept |
| `w+` | read and write | no | erased |
| `a+` | read and append | no | kept |
| `b` | binary (add to any) | | |
| `t` | text (default) | | |

```python
open("img.png", "rb")       # binary read
open("log.txt", "at")       # append, text
open("new.txt", "x")        # error if it exists
```

### Pointer starts at

- `r`, `w`, `x`: beginning
- `a`: end

### Invalid

```python
# open("a.txt", "rw")   # ValueError: must have exactly one of create/read/write/append mode
```

---

## 5. Syntax and rules

```text
r  w  a  x  +  b  t
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Compare w and a

```python
with open("m.txt", "w") as f: f.write("one\n")
with open("m.txt", "a") as f: f.write("two\n")
print(open("m.txt").read())
```

### Example 2: Exclusive

```python
try:
    open("m.txt", "x")
except FileExistsError:
    print("already exists")
```

### Example 3: Read and write

```python
with open("m.txt", "r+") as f:
    f.write("ONE")
    f.seek(0)
    print(f.read())
```

### Example 4: Practice

Show what happens to a file's old content with each of `"w"`, `"a"`, `"r+"`.

---

## 8. Common mistakes

### Mistake 1: `"w"` erasing data.

### Mistake 2: Using `"r"` for a missing file.

### Mistake 3: Combining modes wrongly.

---

## 9. Edge cases

### 1. Mode `U` was removed in 3.11.

### 2. `r+` does not create files.

### 3. Binary and text modes differ in the type returned.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Read Mode / Write Mode / Append Mode | Details |
| Exclusive Creation Mode | `x` |
| Binary Mode / Text Mode | `b` / `t` |
| open() | Where modes are used |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose the right mode.
- [ ] I know `w` erases the file.
