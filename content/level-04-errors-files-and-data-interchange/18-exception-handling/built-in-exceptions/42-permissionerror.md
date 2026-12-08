---
title: "PermissionError"
type: python-concept
level: 4
topic: 18
tags: [permissionerror]
---

## 1. What is it?

**`PermissionError` is raised when you do not have the rights to perform a file or directory operation.**

```python
import os, tempfile
p = os.path.join(tempfile.mkdtemp(), 'secret.txt')
open(p, 'w').close()
os.chmod(p, 0)
try:
    open(p)
except PermissionError:
    print('denied')
```

Output:

```text
denied
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `PermissionError` covers this case.

---

## 3. When should I use it?

You will meet it when opening a protected file.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`PermissionError` inherits from `OSError`.

```python
print(PermissionError.__mro__)
```

### Common causes

- Opening a protected file.
- Writing in a read-only folder or file.
- Deleting a file in use (Windows).
- Running without needed privileges.

### How to handle it

Check file permissions (`os.access`, `Path.stat`), choose a writable location (user home, temp folder) or ask for the right privileges.

Note: administrator / root accounts can bypass file permissions, so the example above prints `denied` only for a normal user.

```python
import tempfile
with tempfile.TemporaryDirectory() as d:
    print('use', d)
```

---

## 5. Syntax and rules

```text
class PermissionError(OSError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
import os, tempfile
p = os.path.join(tempfile.mkdtemp(), 'secret.txt')
open(p, 'w').close()
os.chmod(p, 0)
try:
    open(p)
except PermissionError:
    print('denied')
```

### Example 2: Catch it

```python
try:
    import os, tempfile
    p = os.path.join(tempfile.mkdtemp(), 'secret.txt')
    open(p, 'w').close()
    os.chmod(p, 0)
    try:
        open(p)
    except PermissionError:
        print('denied')
except PermissionError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(PermissionError, OSError))
```

### Example 4: Practice

Write a function that raises `PermissionError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Writing to program or system folders.

### Mistake 2: Opening a directory as a file.

### Mistake 3: Assuming files are closed (Windows locks).

---

## 9. Edge cases

### 1. `errno` is `EACCES` or `EPERM`.

### 2. Directories can raise `IsADirectoryError` instead.

### 3. Antivirus tools can cause intermittent `PermissionError` on Windows.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| OSError | Parent |
| File Permissions | Concepts |
| tempfile | Safe writable locations |
| FileNotFoundError | Sibling |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `PermissionError`.
- [ ] I know what usually causes it.
