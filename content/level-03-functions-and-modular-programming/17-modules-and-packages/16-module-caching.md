---
title: "Module Caching"
type: python-concept
level: 3
topic: 17
tags: [module-caching]
---

## 1. What is it?

**Module caching means Python imports a module only once per program run and keeps it in memory, so later imports reuse the same module object.**

```python
import math
import math          # no second load
```

---

## 2. Why does it exist?

Loading a module can be slow and its code should run only once (for example, setting up shared state).

---

## 3. When should I use it?

Remember it when a module's changes do not appear, when sharing state between modules, and when testing.

---

## 4. How does it work?

### How it works

On `import x`, Python looks in `sys.modules`. If `x` is there, it reuses it.

```python
import sys, json
print("json" in sys.modules)
import json as j2
print(j2 is json)             # True
```

### Shared state

```python
# config.py
settings = {"debug": False}

# a.py
import config
config.settings["debug"] = True

# b.py
import config
print(config.settings)        # {'debug': True}  (same object)
```

### Changes to the source are not seen

Editing `mymodule.py` while the program runs does not update it. Reload:

```python
import importlib
importlib.reload(mymodule)
```

### Force a fresh import

```python
import sys
del sys.modules["mymodule"]
import mymodule               # loads again
```

### Bytecode cache

Separate from `sys.modules`: compiled `.pyc` files in `__pycache__` speed up the next program start.

---

## 5. Syntax and rules

```text
sys.modules
importlib.reload(module)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Same object

```python
import os
import os as again
print(os is again)
```

### Example 2: Cache check

```python
import sys
print("os" in sys.modules)
```

### Example 3: Reload

```python
import importlib, math
importlib.reload(math)
```

### Example 4: Practice

Show that two imports of the same custom module share one object.

---

## 8. Common mistakes

### Mistake 1: Expecting edits to appear without reload.

### Mistake 2: Relying on import side effects each time.

### Mistake 3: Reloading modules whose objects are already used elsewhere.

---

## 9. Edge cases

### 1. Reload does not update references already held elsewhere.

### 2. Circular imports interact with the cache.

### 3. `__pycache__` is a different cache.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| sys.modules | The cache dictionary |
| importlib | `reload` |
| Circular Imports | Partial modules in cache |
| Import Internals | Steps of loading |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand module caching.
- [ ] I can reload modules in development.
