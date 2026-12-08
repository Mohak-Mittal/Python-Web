---
title: "Absolute Imports"
type: python-concept
level: 3
topic: 17
tags: [absolute-imports]
---

## 1. What is it?

**An absolute import gives the full path of a module starting from the top of the project (or from the standard library): `import package.subpackage.module`.**

```python
from mypackage.utils import helper
import mypackage.database.connection
```

---

## 2. Why does it exist?

Full paths are clear, work no matter where the importing file lives, and are recommended by PEP 8.

---

## 3. When should I use it?

Use absolute imports by default in packages and applications.

---

## 4. How does it work?

Project layout:

```text
project/
├── main.py
└── mypackage/
    ├── __init__.py
    ├── utils.py
    └── database/
        ├── __init__.py
        └── connection.py
```

Inside any file, even `connection.py`:

```python
from mypackage.utils import helper
from mypackage.database import connection
```

### Requirement

The top-level folder (`project/`) must be on `sys.path`. Running `python main.py` from `project/` does that automatically.

### Advantages

1. Unambiguous.
2. Easy to search and move.
3. Work in scripts and packages.

### Python 3 rule

`import utils` is always absolute (there are no implicit relative imports in Python 3).

### Typical error

```text
ModuleNotFoundError: No module named 'mypackage'
```

Fix `sys.path`, the working directory, or install the package.

---

## 5. Syntax and rules

```text
import package.module
from package.subpackage import module
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Standard library

```python
from os.path import join
import xml.etree.ElementTree as ET
```

### Example 2: Project style

```python
# from myapp.models.user import User
```

### Example 3: Check the search path

```python
import sys
print(sys.path[0])
```

### Example 4: Practice

Create a two-level package and import a function from the lower level with an absolute import.

---

## 8. Common mistakes

### Mistake 1: Wrong working directory.

### Mistake 2: Missing `__init__.py` in old-style packages.

### Mistake 3: Importing from a file name instead of a package path.

---

## 9. Edge cases

### 1. Absolute imports depend on `sys.path`.

### 2. Editable installs (`pip install -e .`) help development.

### 3. Namespace packages need no `__init__.py`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Relative Imports | Alternative |
| sys.path | Search locations |
| Packages | Structure |
| __init__.py | Package marker |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write absolute imports in a package.
- [ ] I can fix common import path errors.
