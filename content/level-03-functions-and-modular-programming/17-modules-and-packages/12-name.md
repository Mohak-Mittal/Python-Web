---
title: "__name__"
type: python-concept
level: 3
topic: 17
tags: [name]
---

## 1. What is it?

**`__name__` is a built-in variable in every module that holds the module's name. When a file is run directly it equals `"__main__"`.**

```python
print(__name__)
```

Run directly, this prints `__main__`. Imported, it prints the module name.

---

## 2. Why does it exist?

Python must tell scripts apart from imported modules, so code can behave differently in each case.

---

## 3. When should I use it?

Use it to run code only when the file is executed directly, and to log with the module's name.

---

## 4. How does it work?

### Values

| How the file is used | `__name__` |
|---|---|
| `python file.py` | `"__main__"` |
| `import file` | `"file"` |
| `import pkg.mod` | `"pkg.mod"` |
| REPL | `"__main__"` |

### Logging

```python
import logging
logger = logging.getLogger(__name__)
```

### Check yourself

`tools.py`:

```python
print("name is", __name__)
```

```python
import tools            # prints: name is tools
```

### Related variables

```python
print(__file__)         # path of the file
print(__doc__)          # module docstring
print(__package__)      # package name
print(__spec__)         # import spec (None for __main__ script)
```

---

## 5. Syntax and rules

```text
__name__    __file__    __doc__    __package__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Print

```python
print("running as", __name__)
```

### Example 2: Module name

```python
import json
print(json.__name__)
```

### Example 3: Logging name

```python
import logging
log = logging.getLogger(__name__)
print(log.name)
```

### Example 4: Practice

Write a module that prints different messages when run versus imported.

---

## 8. Common mistakes

### Mistake 1: Comparing to the wrong string.

### Mistake 2: Assuming `__name__` is the file name with `.py`.

### Mistake 3: Misusing in tests.

---

## 9. Edge cases

### 1. `python -m pkg.mod` sets `__name__` to `__main__`.

### 2. Notebooks use `__main__`.

### 3. Relative imports use `__name__` / `__package__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __main__ | The script name |
| if __name__ == '__main__' | Idiom |
| Modules | Where it applies |
| Relative Imports | Use package names |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain `__name__`.
- [ ] I use it for module-aware code.
