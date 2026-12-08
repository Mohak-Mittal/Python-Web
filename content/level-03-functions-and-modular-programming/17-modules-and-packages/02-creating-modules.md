---
title: "Creating Modules"
type: python-concept
level: 3
topic: 17
tags: [creating-modules]
---

## 1. What is it?

**Creating a module is as simple as saving Python code in a `.py` file. Another file can then import it by its file name (without `.py`).**

File `mathtools.py`:

```python
PI = 3.14159

def circle_area(r):
    return PI * r * r
```

File `main.py` (same folder):

```python
import mathtools

print(mathtools.circle_area(2))
```

---

## 2. Why does it exist?

Reusable code should live in its own file so many programs can share it.

---

## 3. When should I use it?

Create a module when a group of functions or classes is used from several places or when a file becomes too long.

---

## 4. How does it work?

### Steps

1. Create `mathtools.py` with your code.
2. Put it in the same folder as the importing script (or on `sys.path`).
3. `import mathtools`.

### Naming rules

- Lowercase, short, `snake_case`: `string_utils.py`.
- No hyphens or spaces (`my-utils.py` cannot be imported by name).
- Do not reuse standard names (`random.py`, `json.py`).

### Module docstring and `__all__`

```python
"""Tools for circles."""

__all__ = ["circle_area"]        # names exported by `from mathtools import *`

PI = 3.14159
def circle_area(r): ...
def _helper(): ...               # underscore = internal
```

### Code that runs on import

Top-level statements run when the module is imported. Keep it to definitions; put scripts under `if __name__ == "__main__":`.

### Reloading during development

```python
import importlib
importlib.reload(mathtools)
```

---

## 5. Syntax and rules

```text
# file: name.py
def function(): ...
# elsewhere
import name
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Two files

```python
# greetings.py
def hello(name):
    return f"Hello, {name}"

# main.py
import greetings
print(greetings.hello("Asha"))
```

### Example 2: With a constant

```python
# config.py
DEBUG = True
```

### Example 3: Run as script too

```python
# tools.py
def double(n): return n * 2
if __name__ == "__main__":
    print(double(21))
```

### Example 4: Practice

Create `shapes.py` with `area_rect` and `area_circle`, and import it from another file.

---

## 8. Common mistakes

### Mistake 1: Naming clashes with standard modules.

### Mistake 2: Files in different folders not on `sys.path`.

### Mistake 3: Running heavy code at import time.

---

## 9. Edge cases

### 1. Module names must be valid identifiers.

### 2. A same-named folder or file can shadow packages.

### 3. `__all__` controls star-imports only.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Modules | Concept |
| __name__ / __main__ | Script vs import |
| sys.path | Where Python searches |
| Packages | Group modules in folders |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write and import my own module.
- [ ] I follow module naming rules.
