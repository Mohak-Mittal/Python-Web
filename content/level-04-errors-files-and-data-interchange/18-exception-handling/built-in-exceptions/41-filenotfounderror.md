---
title: "FileNotFoundError"
type: python-concept
level: 4
topic: 18
tags: [filenotfounderror]
---

## 1. What is it?

**`FileNotFoundError` is raised when a file or directory you try to open or use does not exist.**

```python
try:
    open('missing.txt')
except FileNotFoundError as e:
    print(e.filename)
```

Output:

```text
missing.txt
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `FileNotFoundError` covers this case.

---

## 3. When should I use it?

You will meet it when wrong path or file name.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`FileNotFoundError` inherits from `OSError`.

```python
print(FileNotFoundError.__mro__)
```

### Common causes

- Wrong path or file name.
- Wrong working directory.
- The file was deleted or not created yet.
- Relative path confusion.

### How to handle it

Check the path (`os.getcwd()`, `Path(p).resolve()`), test `Path.exists()` when appropriate, or catch the error and create or request the file.

```python
from pathlib import Path
p = Path('data.txt')
text = p.read_text() if p.exists() else ''
```

---

## 5. Syntax and rules

```text
class FileNotFoundError(OSError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    open('missing.txt')
except FileNotFoundError as e:
    print(e.filename)
```

### Example 2: Catch it

```python
try:
    try:
        open('missing.txt')
    except FileNotFoundError as e:
        print(e.filename)
except FileNotFoundError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(FileNotFoundError, OSError))
```

### Example 4: Practice

Write a function that raises `FileNotFoundError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Relative paths depending on where the program is started.

### Mistake 2: Typos and wrong extensions.

### Mistake 3: Checking `exists` then opening (race conditions).

---

## 9. Edge cases

### 1. Better to try and catch than check first (EAFP).

### 2. `errno` is `ENOENT` (2).

### 3. Also raised by `os.remove`, `os.listdir`, `shutil` functions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| OSError | Parent |
| Relative Paths | Common cause |
| pathlib | `Path.exists()` |
| open() | Where it is raised |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `FileNotFoundError`.
- [ ] I know what usually causes it.
