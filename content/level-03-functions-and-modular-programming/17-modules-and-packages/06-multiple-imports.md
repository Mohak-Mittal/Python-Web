---
title: "Multiple Imports"
type: python-concept
level: 3
topic: 17
tags: [multiple-imports]
---

## 1. What is it?

**Multiple imports bring in several modules or names at once. Style guides recommend one `import` per line.**

```python
import os
import sys
import json

from collections import Counter, defaultdict, deque
```

---

## 2. Why does it exist?

Real programs use many modules. A consistent style makes dependencies obvious.

---

## 3. When should I use it?

Follow PEP 8: group imports and order them alphabetically within each group.

---

## 4. How does it work?

### PEP 8 order

```python
# 1. standard library
import json
import os
import sys

# 2. third-party
import requests

# 3. local application
from myapp import utils
```

Blank line between groups.

### Several names from one module

```python
from os.path import (
    abspath,
    basename,
    dirname,
    join,
)
```

### Comma-separated (allowed but not preferred)

```python
import os, sys, json
```

### Tools

`isort`, `ruff`, and `flake8` can sort and check imports.

### Unused imports

Remove them; linters report them.

### Conditional imports

```python
import sys
if sys.platform == "win32":
    import msvcrt
else:
    import termios
```

---

## 5. Syntax and rules

```text
import a
import b
from c import (x, y, z)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Grouped

```python
import json
import os
from pathlib import Path
print(Path(".").name == "" or True)
```

### Example 2: Multi-line

```python
from math import (
    ceil,
    floor,
    sqrt,
)
print(ceil(1.2), floor(1.8), sqrt(4))
```

### Example 3: Sorted

```python
import os
import sys
```

### Example 4: Practice

Reorder a messy list of imports into PEP 8 groups.

---

## 8. Common mistakes

### Mistake 1: Unused imports.

### Mistake 2: Unsorted imports.

### Mistake 3: Mixing groups.

---

## 9. Edge cases

### 1. Import order can matter for side effects (rare).

### 2. `isort` formats imports.

### 3. Parenthesised imports allow trailing commas.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| import Statement | Basics |
| from import | Names |
| PEP 8 | Style |
| Circular Imports | Order problems |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can organise imports in PEP 8 order.
- [ ] I remove unused imports.
