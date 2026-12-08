---
title: "OSError"
type: python-concept
level: 4
topic: 18
tags: [oserror]
---

## 1. What is it?

**`OSError` is raised when an operating-system-related operation fails: files, directories, devices, sockets and processes.**

```python
try:
    open('/no/such/file.txt')
except OSError as e:
    print(e.errno, e.strerror)
```

Output:

```text
2 No such file or directory
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `OSError` covers this case.

---

## 3. When should I use it?

You will meet it when missing files or directories.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`OSError` inherits from `Exception`.

```python
print(OSError.__mro__)
```

### Common causes

- Missing files or directories.
- No permission.
- Disk full, device errors.
- Network and socket errors.

### How to handle it

Catch the specific subclass when you can (`FileNotFoundError`, `PermissionError`), otherwise `OSError`, and inspect `errno`, `strerror` and `filename`.

```python
import errno
try:
    open('x')
except OSError as e:
    if e.errno == errno.ENOENT:
        print('no such file')
```

---

## 5. Syntax and rules

```text
class OSError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    open('/no/such/file.txt')
except OSError as e:
    print(e.errno, e.strerror)
```

### Example 2: Catch it

```python
try:
    try:
        open('/no/such/file.txt')
    except OSError as e:
        print(e.errno, e.strerror)
except OSError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(OSError, Exception))
```

### Example 4: Practice

Write a function that raises `OSError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Catching `OSError` when a subclass is clearer.

### Mistake 2: Ignoring `errno`.

### Mistake 3: Parsing the message text.

---

## 9. Edge cases

### 1. Aliases: `IOError`, `EnvironmentError`, `socket.error`, `select.error` are all `OSError`.

### 2. Subclasses are chosen automatically from `errno`.

### 3. Has `errno`, `strerror`, `filename`, `filename2`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| FileNotFoundError | Subclass |
| PermissionError | Subclass |
| File Handling | Where you meet it |
| errno module | Error numbers |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `OSError`.
- [ ] I know what usually causes it.
