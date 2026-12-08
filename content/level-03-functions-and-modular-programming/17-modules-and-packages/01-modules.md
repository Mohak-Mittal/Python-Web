---
title: "Modules"
type: python-concept
level: 3
topic: 17
tags: [modules]
---

## 1. What is it?

**A module is a file containing Python code (functions, classes, variables) that you can import and reuse. Any `.py` file is a module.**

```python
import math

print(math.sqrt(16))
print(math.pi)
```

Output:

```text
4.0
3.141592653589793
```

---

## 2. Why does it exist?

Big programs cannot live in one file. Modules split code into manageable, reusable, testable pieces with their own namespaces.

---

## 3. When should I use it?

Create a module to group related functions and classes, and import modules from the standard library and from other developers.

---

## 4. How does it work?

### Three kinds

| Kind | Example |
|---|---|
| Built-in (in the interpreter) | `sys`, `builtins` |
| Standard library | `math`, `json`, `os` |
| Third-party / your own | `requests`, `utils.py` |

### What an import does

1. Finds the module (searching `sys.path`).
2. Runs its code **once**.
3. Stores it in `sys.modules`.
4. Binds a name to the module object.

### A module is an object

```python
import math
print(type(math))           # <class 'module'>
print(math.__name__)        # math
print(dir(math)[:3])
print(math.__file__)        # path (for non-built-in modules)
```

### Benefits

- Reuse across programs.
- Separate namespaces: `math.sqrt` vs your `sqrt`.
- Easier testing and maintenance.

---

## 5. Syntax and rules

```text
import module
from module import name
module.name
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Use a module

```python
import random
print(random.choice(["a", "b", "c"]) in "abc")
```

### Example 2: Inspect

```python
import json
print(json.__name__, hasattr(json, "dumps"))
```

### Example 3: List functions

```python
import math
print([n for n in dir(math) if n.startswith("s")][:5])
```

### Example 4: Practice

Import three standard modules and print one function from each.

---

## 8. Common mistakes

### Mistake 1: Naming your file like a standard module (`random.py`).

### Mistake 2: Forgetting to import.

### Mistake 3: Using `import *` carelessly.

---

## 9. Edge cases

### 1. Modules run once, on first import.

### 2. Modules are cached in `sys.modules`.

### 3. Each module has its own global namespace.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Creating Modules | Write your own |
| import Statement | How to import |
| Packages | Folders of modules |
| sys.modules | The cache |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain modules.
- [ ] I can import and inspect them.
