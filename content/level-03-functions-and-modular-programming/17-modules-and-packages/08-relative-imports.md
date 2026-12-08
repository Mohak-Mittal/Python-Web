---
title: "Relative Imports"
type: python-concept
level: 3
topic: 17
tags: [relative-imports]
---

## 1. What is it?

**A relative import uses dots to refer to modules relative to the current package: `from . import x`, `from .utils import y`, `from ..other import z`.**

```python
# inside mypackage/database/connection.py
from . import settings              # same package
from .queries import run            # sibling module
from ..utils import helper          # parent package
```

---

## 2. Why does it exist?

Relative imports keep a package working even if its top-level name changes, and shorten imports inside a package.

---

## 3. When should I use it?

Use them inside packages for closely related modules. Use absolute imports elsewhere.

---

## 4. How does it work?

### Dots

| Syntax | Meaning |
|---|---|
| `.` | current package |
| `..` | parent package |
| `...` | grandparent package |

### Only `from ... import ...`

```python
from .module import name         # ok
# import .module                 # SyntaxError
```

### Only inside packages

Relative imports need `__package__` to be set, so the file must be imported as part of a package. Running the file directly fails:

```text
ImportError: attempted relative import with no known parent package
```

Run modules inside a package with `-m`:

```text
python -m mypackage.database.connection
```

### Example layout

```text
mypackage/
├── __init__.py
├── utils.py
└── database/
    ├── __init__.py
    ├── connection.py     # from ..utils import helper
    └── queries.py        # from .connection import connect
```

### PEP 8

Absolute imports are preferred; explicit relative imports are acceptable inside complex packages.

---

## 5. Syntax and rules

```text
from . import module
from .module import name
from ..package import module
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sibling

```python
# package/a.py
# from .b import value
```

### Example 2: Parent

```python
# package/sub/c.py
# from ..a import func
```

### Example 3: Error

```python
# running a package file directly gives:
# ImportError: attempted relative import with no known parent package
```

### Example 4: Practice

Build a package with a sibling and a parent relative import and run it with `python -m`.

---

## 8. Common mistakes

### Mistake 1: Running a module directly with relative imports.

### Mistake 2: Using too many dots.

### Mistake 3: Mixing styles inconsistently.

---

## 9. Edge cases

### 1. Relative imports depend on `__package__`.

### 2. `__name__` is the module's full dotted name inside packages.

### 3. Top-level scripts cannot use them.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Absolute Imports | Preferred style |
| Packages | Where they work |
| __name__ | Dotted names |
| python -m | Run modules as part of packages |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write relative imports.
- [ ] I know the `-m` fix.
