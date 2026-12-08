---
title: "Circular Imports"
type: python-concept
level: 3
topic: 17
tags: [circular-imports]
---

## 1. What is it?

**A circular import happens when module A imports module B and B imports A (directly or through others). It can fail or give half-initialised modules.**

```python
# a.py
import b
def fa(): return b.fb()

# b.py
import a
def fb(): return "B"
```

---

## 2. Why does it exist?

Large projects easily grow cycles. Knowing why they fail helps you restructure code.

---

## 3. When should I use it?

Detect and avoid them. They usually mean two modules are too tightly coupled.

---

## 4. How does it work?

### What goes wrong

With `from a import x` in `b` while `a` is still loading, `x` may not exist yet:

```text
ImportError: cannot import name 'x' from partially initialized module 'a'
(most likely due to a circular import)
```

### Why

Python puts the module into `sys.modules` **before** it finishes running, so the second module sees an incomplete module.

### Fixes

1. **Restructure:** move shared code to a third module.
2. **Import the module, not names:** `import a` and use `a.x` later (at call time).
3. **Import inside a function** (lazy):

```python
def fb():
    import a
    return a.helper()
```

4. **Reorder** imports or definitions (fragile).
5. **Type hints only:** use `from __future__ import annotations` and `typing.TYPE_CHECKING`:

```python
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from a import ClassA
```

### Detect

Linters (pylint `cyclic-import`) and tools like `pydeps` find cycles.

---

## 5. Syntax and rules

```text
a -> b -> a
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Function-level import

```python
# b.py
def fb():
    import a
    return a.value
```

### Example 2: Third module

```text
shared.py   # common functions used by a.py and b.py
```

### Example 3: TYPE_CHECKING

```python
from __future__ import annotations
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from models import User
def show(u: User) -> str: ...
```

### Example 4: Practice

Create a cycle between two files, see the error, and fix it with a third module.

---

## 8. Common mistakes

### Mistake 1: Using `from a import x` inside cycles.

### Mistake 2: Fixing with fragile import order.

### Mistake 3: Ignoring the design problem.

---

## 9. Edge cases

### 1. Cycles may work if names are used only at call time.

### 2. `__init__.py` re-exports often cause cycles.

### 3. Partially initialised modules are in `sys.modules`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Module Caching | Why partial modules exist |
| sys.modules | Where they sit |
| Packages | Where cycles often appear |
| Import Internals | Order of loading |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and fix circular imports.
- [ ] I can restructure shared code.
