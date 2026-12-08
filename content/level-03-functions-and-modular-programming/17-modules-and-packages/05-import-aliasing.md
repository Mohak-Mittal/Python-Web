---
title: "Import Aliasing"
type: python-concept
level: 3
topic: 17
tags: [import-aliasing]
---

## 1. What is it?

**Import aliasing gives a module or name a different local name using `as`.**

```python
import numpy as np
from datetime import datetime as dt
```

---

## 2. Why does it exist?

It shortens long names, follows community conventions and avoids name clashes.

---

## 3. When should I use it?

Use it for standard conventions (`np`, `pd`, `plt`) and to resolve clashes.

---

## 4. How does it work?

```python
import math as m
print(m.sqrt(16))

from collections import OrderedDict as OD

# clash fix
from json import loads as json_loads
from yaml import safe_load as yaml_load
```

### Common conventions

| Library | Alias |
|---|---|
| numpy | `np` |
| pandas | `pd` |
| matplotlib.pyplot | `plt` |
| tensorflow | `tf` |
| datetime (class) | `dt` (sometimes) |

### The original name is not bound

```python
import math as m
# math.sqrt(4)        # NameError
```

### Compatibility imports

```python
try:
    import simplejson as json
except ImportError:
    import json
```

### Do not over-alias

Use only well-known aliases so others can read your code.

---

## 5. Syntax and rules

```text
import module as alias
from module import name as alias
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Short name

```python
import statistics as stats
print(stats.mean([1, 2, 3]))
```

### Example 2: Avoid clash

```python
from math import floor as math_floor
def floor(x): return "mine"
print(math_floor(2.7), floor(1))
```

### Example 3: Fallback

```python
try:
    import tomllib as toml
except ImportError:
    toml = None
```

### Example 4: Practice

Import two functions with the same name from different modules using aliases.

---

## 8. Common mistakes

### Mistake 1: Aliases that confuse (`import os as math`).

### Mistake 2: Using the original name after aliasing.

### Mistake 3: Inconsistent aliases across files.

---

## 9. Edge cases

### 1. Aliases are only local names.

### 2. `as` works for submodules too.

### 3. Tools understand common aliases.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| import Statement | Basics |
| from import | Names |
| Variable Shadowing | Clash example |
| Multiple Imports | Several at once |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can alias modules and names.
- [ ] I use standard aliases.
