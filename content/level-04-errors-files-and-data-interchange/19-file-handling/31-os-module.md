---
title: "os Module"
type: python-concept
level: 4
topic: 19
tags: [os-module]
---

## 1. What is it?

**The `os` module provides functions that talk to the operating system: files, folders, environment variables, processes and paths.**

```python
import os

print(os.getcwd())
print(os.listdir("."))
print(os.environ.get("HOME"))
```

---

## 2. Why does it exist?

It is the traditional toolbox for system interaction and is found in much existing code.

---

## 3. When should I use it?

Use `os` for environment variables, process info, low-level operations and `os.walk`. For paths prefer `pathlib`.

---

## 4. How does it work?

### Common functions

| Area | Functions |
|---|---|
| Paths | `os.path.join`, `exists`, `isfile`, `isdir`, `abspath`, `basename`, `dirname`, `splitext`, `getsize` |
| Folders | `getcwd`, `chdir`, `listdir`, `mkdir`, `makedirs`, `rmdir`, `walk`, `scandir` |
| Files | `remove`, `rename`, `replace`, `stat`, `chmod` |
| Environment | `environ`, `getenv`, `putenv` |
| System | `name`, `sep`, `linesep`, `cpu_count`, `getpid`, `system` |

```python
import os

print(os.name)                        # 'posix' or 'nt'
print(os.sep, repr(os.linesep))
print(os.getenv("USER", "unknown"))
os.environ["MY_FLAG"] = "1"
print(os.path.splitext("report.final.pdf"))      # ('report.final', '.pdf')
print(os.path.join("a", "b", "c.txt"))
print(os.cpu_count() >= 1)
```

### `os.path`

```python
os.path.exists("x")     os.path.isfile("x")     os.path.isdir("x")
os.path.basename("/a/b.txt")      # 'b.txt'
os.path.dirname("/a/b.txt")       # '/a'
```

### Run commands (prefer `subprocess`)

```python
os.system("echo hi")
```

### Walk

```python
for root, dirs, files in os.walk("."):
    ...
```

---

## 5. Syntax and rules

```text
import os   os.path   os.environ
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Environment

```python
import os
print(os.environ.get("PATH", "")[:1] != "")
```

### Example 2: Extension

```python
import os
print(os.path.splitext("photo.jpeg")[1])
```

### Example 3: Create and list

```python
import os
os.makedirs("osdemo", exist_ok=True)
print(os.path.isdir("osdemo"))
```

### Example 4: Practice

Print the number of files (not folders) directly inside the current directory using `os.listdir`.

---

## 8. Common mistakes

### Mistake 1: Using `os.system` for complex commands.

### Mistake 2: Changing the working directory globally.

### Mistake 3: Hard-coding separators.

---

## 9. Edge cases

### 1. `os.environ` changes affect child processes.

### 2. `os.path` is still widely used.

### 3. Functions differ slightly on Windows.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pathlib Module | Modern paths |
| shutil Module | High-level operations |
| subprocess (Level 09) | Run programs |
| sys (Level 09) | Interpreter info |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use common `os` and `os.path` functions.
- [ ] I prefer `pathlib` for paths.
