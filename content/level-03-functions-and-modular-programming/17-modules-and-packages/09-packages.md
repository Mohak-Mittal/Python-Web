---
title: "Packages"
type: python-concept
level: 3
topic: 17
tags: [packages]
---

## 1. What is it?

**A package is a folder of modules that Python can import as a unit. Traditionally it contains an `__init__.py` file.**

```text
shapes/
├── __init__.py
├── circle.py
└── square.py
```

```python
from shapes import circle
from shapes.square import area
```

---

## 2. Why does it exist?

Packages organise large projects into a hierarchy and give modules their own namespace.

---

## 3. When should I use it?

Create a package when you have several related modules, or when you plan to distribute your code.

---

## 4. How does it work?

### Rules

- A folder with `__init__.py` is a **regular package**.
- A folder without it can still work as a **namespace package** (Python 3.3+).
- Subfolders can be packages too (nested packages).

### Importing

```python
import shapes                 # runs shapes/__init__.py
import shapes.circle          # loads shapes/circle.py
from shapes import circle
from shapes.circle import area
```

### Attributes

```python
import json
print(json.__path__)          # list of folders for the package
print(json.__name__)          # 'json'
print(json.__package__)       # 'json'
```

### Standard library packages

`json`, `email`, `xml`, `urllib`, `asyncio`, `logging` ...

### Third-party packages

Installed into `site-packages` with `pip`.

---

## 5. Syntax and rules

```text
package/
    __init__.py
    module.py
    subpackage/
        __init__.py
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Standard package

```python
import json.decoder
print(json.decoder.__name__)
```

### Example 2: Inspect

```python
import email
print(email.__path__[0].endswith("email"))
```

### Example 3: Layout

```text
store/
  __init__.py
  products.py
  orders.py
```

### Example 4: Practice

Create a package named `tools` with two modules and import both in different ways.

---

## 8. Common mistakes

### Mistake 1: Folder name clashes with a module name.

### Mistake 2: Missing `__init__.py` when needed.

### Mistake 3: Wrong working directory.

---

## 9. Edge cases

### 1. Packages are modules with `__path__`.

### 2. Importing a package does not import its submodules automatically.

### 3. `__init__.py` can be empty.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Nested Packages | Packages in packages |
| __init__.py | The marker file |
| Namespace Packages | Without `__init__.py` |
| Package Distribution Basics | Sharing packages |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and import packages.
- [ ] I know the layout rules.
