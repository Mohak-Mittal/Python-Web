---
title: "import Statement"
type: python-concept
level: 3
topic: 17
tags: [import-statement]
---

## 1. What is it?

**The `import` statement loads a module and gives you a name for it. You then reach its contents with dot notation.**

```python
import math

print(math.sqrt(25))
```

Output:

```text
5.0
```

---

## 2. Why does it exist?

Importing keeps code organised and avoids name clashes, because each module's names stay behind the module's name.

---

## 3. When should I use it?

Use `import module` as the default style. It keeps it clear where each name comes from.

---

## 4. How does it work?

### Forms

```python
import math                       # use math.sqrt
import math, os                   # several (style: one per line)
import os.path                    # submodule
import numpy as np                # alias
```

### Where imports go

At the top of the file, grouped:

1. Standard library
2. Third-party
3. Your own modules

### What Python does

1. Check `sys.modules` (cache).
2. If missing: find, load and run the module.
3. Bind the name in the current namespace.

### Errors

```python
# import nothing_here           # ModuleNotFoundError
```

### Imports inside functions

Allowed (lazy import), but top-level imports are the norm.

```python
def plot():
    import matplotlib.pyplot as plt
```

### Dynamic

```python
import importlib
mod = importlib.import_module("json")
```

---

## 5. Syntax and rules

```text
import module
import package.module
import module as alias
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Basic

```python
import random
print(0 <= random.random() < 1)
```

### Example 2: Submodule

```python
import os.path
print(os.path.join("a", "b"))
```

### Example 3: Check import

```python
import sys
print("math" in sys.modules)
import math
print("math" in sys.modules)
```

### Example 4: Practice

Import `datetime` and print today's year.

---

## 8. Common mistakes

### Mistake 1: Misspelling the module name.

### Mistake 2: Circular imports.

### Mistake 3: Importing inside loops (cached, but wasteful style).

---

## 9. Edge cases

### 1. `import a.b` binds the name `a`.

### 2. Re-importing does not re-run the module.

### 3. `__import__` is the low-level function.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| from import | Import specific names |
| Import Aliasing | `as` |
| Module Caching | Why it runs once |
| Absolute Imports | Full paths |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can import modules in all basic forms.
- [ ] I order my imports properly.
