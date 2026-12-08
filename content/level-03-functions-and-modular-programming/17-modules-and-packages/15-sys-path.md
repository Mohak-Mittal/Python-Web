---
title: "sys.path"
type: python-concept
level: 3
topic: 17
tags: [sys-path]
---

## 1. What is it?

**`sys.path` is the list of folders where Python searches for modules when you import one.**

```python
import sys

for p in sys.path:
    print(p)
```

---

## 2. Why does it exist?

Python needs to know where to find modules. `sys.path` is that search list.

---

## 3. When should I use it?

Inspect it to debug `ModuleNotFoundError`, and change it (carefully) for special setups.

---

## 4. How does it work?

### Order of entries

1. The script's folder (or `''` for the current directory in the REPL).
2. Folders in the `PYTHONPATH` environment variable.
3. The standard library folders.
4. `site-packages` (installed packages).
5. `.pth` file entries.

```python
import sys
print(sys.path[0])           # script directory
```

### Add a folder temporarily

```python
import sys
sys.path.append("/path/to/my/modules")
sys.path.insert(0, "/first/choice")    # searched first
import mymodule
```

### Environment variable

```text
export PYTHONPATH=/path/to/modules        # macOS/Linux
set PYTHONPATH=C:\path\to\modules       # Windows
```

### Better approaches

- Install your package: `pip install -e .`
- Use virtual environments.
- Use packages with absolute imports.

### Find where a module comes from

```python
import json
print(json.__file__)
print(json.__spec__.origin)
```

### Shadowing danger

A file named `random.py` in your folder is found **before** the standard `random`.

---

## 5. Syntax and rules

```text
sys.path    sys.path.append(folder)    PYTHONPATH
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Show

```python
import sys
print(len(sys.path) > 0)
```

### Example 2: Add and import

```python
import sys, os
sys.path.insert(0, os.getcwd())
```

### Example 3: Locate a module

```python
import importlib.util
spec = importlib.util.find_spec("json")
print(spec.origin.endswith("__init__.py"))
```

### Example 4: Practice

Place a module in another folder and import it by adding the folder to `sys.path`.

---

## 8. Common mistakes

### Mistake 1: Editing `sys.path` instead of fixing the project layout.

### Mistake 2: Name clashes with standard modules.

### Mistake 3: Relative paths in `sys.path`.

---

## 9. Edge cases

### 1. `sys.path` is a normal list.

### 2. Changes last only for the current run.

### 3. `site` adds user site-packages.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Absolute Imports | Rely on it |
| Module Caching | Checked before searching |
| importlib | Programmatic importing |
| Virtual Environments (Level 01) | Isolated site-packages |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can inspect and extend `sys.path`.
- [ ] I know better alternatives.
