---
title: "__init__.py"
type: python-concept
level: 3
topic: 17
tags: [init-py]
---

## 1. What is it?

**`__init__.py` is a file that marks a folder as a package. It runs when the package is first imported and can define what the package exposes.**

```python
# shapes/__init__.py
from .circle import area as circle_area
from .square import area as square_area

__all__ = ["circle_area", "square_area"]
```

---

## 2. Why does it exist?

It lets package authors present a simple public interface and run setup code.

---

## 3. When should I use it?

Use it to expose key names, set `__all__`, define package metadata and (sparingly) run initialisation code.

---

## 4. How does it work?

### Empty is fine

```text
mypackage/__init__.py     # empty file
```

### Re-export names

```python
# mypackage/__init__.py
from .core import Engine
from .utils import helper

__version__ = "1.0.0"
__all__ = ["Engine", "helper"]
```

Users can then write `from mypackage import Engine`.

### What runs

`import mypackage` runs `__init__.py` **once**. Submodules are imported only when asked (unless `__init__` imports them).

### Keep it light

Avoid heavy work (network, big imports) at import time: it slows every import.

### `__all__`

Controls `from package import *`.

### Lazy loading (module `__getattr__`)

```python
def __getattr__(name):
    if name == "heavy":
        from . import heavy
        return heavy
    raise AttributeError(name)
```

### Namespace packages

Folders without `__init__.py` still work as namespace packages (Python 3.3+), but regular packages are clearer.

---

## 5. Syntax and rules

```text
package/__init__.py
__all__ = [...]
__version__ = "..."
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Version

```python
# __init__.py
__version__ = "0.1"
```

### Example 2: Re-export

```python
# from .models import User
```

### Example 3: Check

```python
import json
print(json.__file__.endswith("__init__.py"))
```

### Example 4: Practice

Create a package whose `__init__.py` re-exports two functions from different modules.

---

## 8. Common mistakes

### Mistake 1: Heavy code in `__init__.py`.

### Mistake 2: Circular imports through `__init__`.

### Mistake 3: Forgetting to re-export public names.

---

## 9. Edge cases

### 1. Can be empty.

### 2. Runs once.

### 3. Defines the package namespace.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Packages | Where it lives |
| Namespace Packages | Without it |
| Circular Imports | Common cause |
| __all__ | Star-import list |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `__init__.py` to expose names.
- [ ] I keep it light.
