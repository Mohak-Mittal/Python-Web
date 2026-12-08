---
title: "Lazy Imports"
type: python-concept
level: 3
topic: 17
tags: [lazy-imports]
---

## 1. What is it?

**Lazy imports delay loading a module until it is actually needed, which speeds up program start and avoids loading unused code.**

```python
def plot(data):
    import matplotlib.pyplot as plt      # loaded only when plot() is called
    plt.plot(data)
```

---

## 2. Why does it exist?

Importing big libraries (numpy, pandas, torch) can take seconds. If a command-line tool does not always need them, lazy loading makes it start faster.

---

## 3. When should I use it?

Use for optional or rarely used heavy dependencies and to break circular imports. Keep normal imports at the top otherwise.

---

## 4. How does it work?

### Import inside a function

```python
def to_df(rows):
    import pandas as pd
    return pd.DataFrame(rows)
```

The first call pays the cost; later calls find the module in `sys.modules` (fast).

### Optional dependencies

```python
try:
    import yaml
except ImportError:
    yaml = None
```

### Module-level `__getattr__` (Python 3.7+)

```python
# mypkg/__init__.py
def __getattr__(name):
    if name == "heavy":
        import importlib
        return importlib.import_module(".heavy", __name__)
    raise AttributeError(name)
```

### `importlib.util.LazyLoader`

```python
import importlib.util, sys

def lazy_import(name):
    spec = importlib.util.find_spec(name)
    loader = importlib.util.LazyLoader(spec.loader)
    spec.loader = loader
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    loader.exec_module(module)
    return module
```

### Measure

```text
python -X importtime script.py
```

### Trade-offs

Errors appear later, and style tools may complain about imports not at the top.

---

## 5. Syntax and rules

```text
def f(): import heavy
__getattr__(name) in a module
importlib.util.LazyLoader
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Delay

```python
def parse(text):
    import json
    return json.loads(text)
print(parse('{"a": 1}'))
```

### Example 2: Optional

```python
try:
    import ujson as json
except ImportError:
    import json
```

### Example 3: Time it

```python
import time
t = time.perf_counter()
import decimal
print(time.perf_counter() - t < 5)
```

### Example 4: Practice

Make a command-line script start faster by moving a heavy import into the function that needs it.

---

## 8. Common mistakes

### Mistake 1: Hiding import errors until late.

### Mistake 2: Overusing lazy imports.

### Mistake 3: Repeated slow first-call surprises.

---

## 9. Edge cases

### 1. Subsequent imports are cheap (cached).

### 2. Lazy loaders have subtle behaviours.

### 3. Type checkers need `TYPE_CHECKING` imports.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| importlib | Tools |
| Circular Imports | A fix |
| Module Caching | Why later imports are cheap |
| sys.modules | Cache |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use lazy imports where they help.
- [ ] I can measure import time.
