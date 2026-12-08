---
title: "sys.modules"
type: python-concept
level: 3
topic: 17
tags: [sys-modules]
---

## 1. What is it?

**`sys.modules` is a dictionary that maps module names to the module objects that are already loaded.**

```python
import sys, json

print(sys.modules["json"] is json)
print(len(sys.modules) > 10)
```

---

## 2. Why does it exist?

It is the cache behind imports and a window into everything your program has loaded.

---

## 3. When should I use it?

Use it to check whether a module is loaded, for testing (replacing modules with fakes), and for advanced import tricks.

---

## 4. How does it work?

```python
import sys
print("math" in sys.modules)         # maybe False
import math
print("math" in sys.modules)         # True
print(sorted(sys.modules)[:5])
```

### Replace a module (testing)

```python
import sys
from unittest import mock

fake = mock.Mock()
sys.modules["heavy_lib"] = fake      # `import heavy_lib` now gives the fake
```

### Remove to re-import

```python
sys.modules.pop("mymodule", None)
```

### Lazy loading and aliases

```python
sys.modules["short"] = sys.modules["very.long.module.name"]
```

### Look inside

```python
mod = sys.modules["__main__"]
print(mod.__name__)
```

### Be careful

Changing `sys.modules` can break imports in confusing ways.

---

## 5. Syntax and rules

```text
sys.modules[name]
name in sys.modules
sys.modules.pop(name, None)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Loaded?

```python
import sys
print("json" in sys.modules)
import json
print("json" in sys.modules)
```

### Example 2: Count

```python
import sys
print(len(sys.modules) > 20)
```

### Example 3: Fake module

```python
import sys, types
fake = types.ModuleType("fake")
fake.value = 42
sys.modules["fake"] = fake
import fake
print(fake.value)
```

### Example 4: Practice

List all loaded modules whose names start with `"os"`.

---

## 8. Common mistakes

### Mistake 1: Deleting entries and breaking references.

### Mistake 2: Replacing standard modules carelessly.

### Mistake 3: Assuming all modules are present.

---

## 9. Edge cases

### 1. Contains `__main__` and built-ins.

### 2. Keys are full dotted names.

### 3. A `None` value blocks an import (`ImportError`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Module Caching | Concept |
| importlib | Import system API |
| Circular Imports | Partially initialised entries |
| Import Hooks | Advanced control |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can inspect `sys.modules`.
- [ ] I can fake modules in tests.
