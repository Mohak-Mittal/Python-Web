---
title: "Newline Handling"
type: python-concept
level: 4
topic: 19
tags: [newline-handling]
---

## 1. What is it?

**Newline handling is how Python converts line endings (`\n`, `\r\n`, `\r`) when reading and writing text files. The `newline` parameter of `open()` controls it.**

```python
with open("lines.txt", "w", encoding="utf-8", newline="") as f:
    f.write("a\nb\n")
```

---

## 2. Why does it exist?

Windows uses `\r\n`, Linux/macOS use `\n`. Python hides the difference unless you need exact control.

---

## 3. When should I use it?

Use the defaults for normal text. Use `newline=""` for the `csv` module and when you must preserve line endings exactly.

---

## 4. How does it work?

### Rules (text mode)

**Reading**

| `newline` | Behaviour |
|---|---|
| `None` (default) | `\n`, `\r`, `\r\n` all become `\n` |
| `""` | Lines split on all endings, endings **returned unchanged** |
| `"\n"`, `"\r"`, `"\r\n"` | Split only on that ending, no translation |

**Writing**

| `newline` | Behaviour |
|---|---|
| `None` | `\n` becomes `os.linesep` (platform default) |
| `""` or `"\n"` | No translation |
| `"\r"`, `"\r\n"` | `\n` becomes that ending |

### CSV rule

Always open CSV files with `newline=""` so the `csv` module controls line endings:

```python
import csv
with open("data.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerow(["a", "b"])
```

### Check endings

```python
with open("lines.txt", "rb") as f:
    print(f.read())
```

### Strip safely

```python
line.rstrip("\r\n")
```

### Platform

```python
import os
print(repr(os.linesep))
```

---

## 5. Syntax and rules

```text
open(path, newline=None | "" | "\n" | "\r\n")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Force Windows endings

```python
with open("win.txt", "w", newline="\r\n") as f:
    f.write("a\nb\n")
print(open("win.txt", "rb").read())
```

### Example 2: Universal reading

```python
with open("win.txt") as f:
    print(f.readlines())
```

### Example 3: Preserve

```python
with open("win.txt", newline="") as f:
    print(f.readlines())
```

### Example 4: Practice

Convert a file with Windows line endings to Unix line endings.

---

## 8. Common mistakes

### Mistake 1: Opening CSV files without `newline=""`.

### Mistake 2: Stripping only `\n`.

### Mistake 3: Assuming `\n` is always the file's ending.

---

## 9. Edge cases

### 1. `splitlines()` handles all endings.

### 2. Binary mode does no translation.

### 3. Mixed endings in one file are possible.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Text Mode | Applies translation |
| csv module | Needs `newline=""` |
| splitlines() (Level 02) | Handles all endings |
| os.linesep | Platform ending |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand newline translation.
- [ ] I open CSV files correctly.
