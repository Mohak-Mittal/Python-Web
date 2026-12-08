---
title: "from import"
type: python-concept
level: 3
topic: 17
tags: [from-import]
---

## 1. What is it?

**`from module import name` imports specific names from a module so you can use them directly, without the module prefix.**

```python
from math import sqrt, pi

print(sqrt(9), pi)
```

Output:

```text
3.0 3.141592653589793
```

---

## 2. Why does it exist?

It shortens code when you use a few names many times.

---

## 3. When should I use it?

Use it for a few well-known names (`from pathlib import Path`). Use plain `import` when many names are needed or clarity matters.

---

## 4. How does it work?

```python
from os.path import join, exists
from collections import defaultdict, Counter
from math import sqrt as square_root       # alias
from datetime import (
    date,
    datetime,
    timedelta,
)
```

### Avoid star-imports

```python
from math import *          # imports every public name
```

Problems: unclear origin of names, name clashes, tools cannot check. It is acceptable only in the REPL.

### Names are copied

```python
from config import DEBUG
# if config.DEBUG changes later, DEBUG here does not
```

Use `import config; config.DEBUG` if the value changes.

### Name clashes

```python
from math import pow
print(pow(2, 3))            # math.pow returns a float: 8.0
```

This hides the built-in `pow`.

### Imports of submodules

```python
from os import path
from package import submodule
```

---

## 5. Syntax and rules

```text
from module import name
from module import a, b as c
from module import (a, b)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Frequent names

```python
from random import randint, choice
print(1 <= randint(1, 6) <= 6)
```

### Example 2: Alias

```python
from datetime import datetime as dt
print(type(dt.now()).__name__)
```

### Example 3: Clash

```python
from math import pow
print(pow(2, 3))
```

### Example 4: Practice

Import three functions from `statistics` and use them on a list.

---

## 8. Common mistakes

### Mistake 1: `from x import *`.

### Mistake 2: Hiding built-in names.

### Mistake 3: Expecting updated values for changing variables.

---

## 9. Edge cases

### 1. The module is still fully imported.

### 2. `ImportError` if the name does not exist.

### 3. Star-imports obey `__all__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| import Statement | Plain import |
| Import Aliasing | `as` |
| Variable Shadowing | Name clashes |
| Circular Imports | Danger with from-imports |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `from ... import ...` sensibly.
- [ ] I avoid star-imports.
