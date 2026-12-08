---
title: "Import Internals"
type: python-concept
level: 3
topic: 17
tags: [import-internals]
---

## 1. What is it?

**Import internals are the steps Python follows to find, load and bind a module: cache check, finders, specs, loaders, module creation and execution.**

```python
import importlib.util

spec = importlib.util.find_spec("json")
print(spec.name, spec.origin)
```

---

## 2. Why does it exist?

Knowing the process explains import errors, caching, `__pycache__`, namespace packages and tools that change imports.

---

## 3. When should I use it?

Read this when debugging complex import problems or building tools that load code.

---

## 4. How does it work?

### The steps

```text
import a.b
  1. import a first (parent), then a.b
  2. look in sys.modules["a.b"]  -> found: reuse
  3. ask finders in sys.meta_path -> ModuleSpec
  4. loader.create_module(spec) -> empty module
  5. put module in sys.modules (before running!)
  6. loader.exec_module(module) -> runs the code
  7. bind the name in the importing namespace
```

### Spec contents

```python
spec = importlib.util.find_spec("json")
print(spec.name)          # 'json'
print(spec.loader)        # loader object
print(spec.origin)        # path to file
print(spec.submodule_search_locations)   # package path list
```

### Bytecode caching

Source `x.py` compiles to `__pycache__/x.cpython-312.pyc`. Python reuses it if the source has not changed (checked by timestamp or hash).

### Special attributes set on a module

`__name__`, `__file__`, `__package__`, `__spec__`, `__loader__`, `__path__` (packages).

### Errors

`ModuleNotFoundError` (no finder found it), `ImportError` (found but loading/name failed).

### Tracing

```text
python -X importtime script.py
python -v script.py
```

---

## 5. Syntax and rules

```text
importlib.util.find_spec(name)
sys.meta_path   sys.modules   __spec__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Spec details

```python
import importlib.util
s = importlib.util.find_spec("os")
print(s.name, s.loader is not None)
```

### Example 2: Module attributes

```python
import json
print(json.__spec__.name, json.__package__)
```

### Example 3: Import time

```text
python -X importtime -c "import json"
```

### Example 4: Practice

Print the `__spec__`, `__loader__` and `__file__` of three modules.

---

## 8. Common mistakes

### Mistake 1: Confusing `ModuleNotFoundError` with `ImportError`.

### Mistake 2: Ignoring `__pycache__` effects.

### Mistake 3: Assuming imports are instant.

---

## 9. Edge cases

### 1. Parent packages are imported first.

### 2. The module is in `sys.modules` before it finishes running.

### 3. `-X importtime` profiles imports.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Import Hooks | Customise steps |
| Module Caching | Step 2 |
| importlib | High-level API |
| Circular Imports | Result of step 5 |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe the import process.
- [ ] I can inspect specs and use `-X importtime`.
