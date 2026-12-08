---
title: "Nested Packages"
type: python-concept
level: 3
topic: 17
tags: [nested-packages]
---

## 1. What is it?

**Nested packages are packages inside other packages, forming a hierarchy of dotted names.**

```text
app/
├── __init__.py
├── core/
│   ├── __init__.py
│   └── engine.py
└── web/
    ├── __init__.py
    └── routes.py
```

```python
from app.core.engine import start
import app.web.routes
```

---

## 2. Why does it exist?

Large projects need structure: grouping by feature or layer keeps code findable.

---

## 3. When should I use it?

Use two or three levels. Deeper nesting makes imports long and hard to follow.

---

## 4. How does it work?

### Dotted names mirror folders

`app.core.engine` is the file `app/core/engine.py`.

### Importing

```python
import app.core.engine                  # use app.core.engine.start()
from app.core import engine
from app.core.engine import start
```

### Each level can have an `__init__.py`

```python
# app/core/__init__.py
from .engine import start               # expose a friendly name
```

Then users write:

```python
from app.core import start
```

### Relative imports between levels

```python
# app/web/routes.py
from ..core import engine
```

### Keep it shallow

Flat is better than nested (Zen of Python).

### Exploring

```python
import pkgutil, json
print([m.name for m in pkgutil.iter_modules(json.__path__)])
```

---

## 5. Syntax and rules

```text
package/sub/subsub/module.py -> package.sub.subsub.module
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Standard nested

```python
import xml.etree.ElementTree as ET
print(ET.__name__)
```

### Example 2: List submodules

```python
import pkgutil, email
print(sorted(m.name for m in pkgutil.iter_modules(email.__path__))[:3])
```

### Example 3: Expose names

```python
# core/__init__.py
# from .engine import start
```

### Example 4: Practice

Make a three-level package and import a function with an absolute and a relative import.

---

## 8. Common mistakes

### Mistake 1: Too many levels.

### Mistake 2: Circular dependencies between sub-packages.

### Mistake 3: Forgetting `__init__.py` in some levels.

---

## 9. Edge cases

### 1. Importing `a.b.c` imports `a` and `a.b` first.

### 2. Each level's `__init__.py` runs.

### 3. Namespace packages can nest too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Packages | Basics |
| __init__.py | Package setup |
| Relative Imports | Between levels |
| Circular Imports | Danger |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build and import nested packages.
- [ ] I can expose names through `__init__.py`.
