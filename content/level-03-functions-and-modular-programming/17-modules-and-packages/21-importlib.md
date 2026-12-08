---
title: "importlib"
type: python-concept
level: 3
topic: 17
tags: [importlib]
---

## 1. What is it?

**`importlib` is the standard-library package that exposes the import system: import modules by name, reload, find specs and build importers.**

```python
import importlib

json = importlib.import_module("json")
print(json.dumps({"a": 1}))
```

---

## 2. Why does it exist?

Sometimes the module name is only known at run time (plugins, configuration). `importlib` imports by string.

---

## 3. When should I use it?

Use it for plugin systems, dynamic imports, reloading in development and loading modules from file paths.

---

## 4. How does it work?

### Import by name

```python
import importlib

name = "math"
mod = importlib.import_module(name)
print(mod.sqrt(16))

sub = importlib.import_module("os.path")
rel = importlib.import_module(".utils", package="mypkg")   # relative
```

### Reload

```python
importlib.reload(mod)
```

### Load from a file path

```python
import importlib.util

spec = importlib.util.spec_from_file_location("plugin", "/path/plugin.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
```

### Check availability without importing

```python
print(importlib.util.find_spec("numpy") is not None)
```

### Package resources

```python
from importlib import resources
text = resources.files("mypkg").joinpath("data.txt").read_text()
```

### Metadata

```python
from importlib.metadata import version
print(version("pip"))
```

---

## 5. Syntax and rules

```text
importlib.import_module(name, package=None)
importlib.reload(module)
importlib.util.find_spec(name)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Dynamic

```python
import importlib
for name in ("json", "math"):
    print(importlib.import_module(name).__name__)
```

### Example 2: Optional dependency

```python
import importlib.util
if importlib.util.find_spec("tomllib"):
    print("tomllib available")
```

### Example 3: Plugin registry

```python
plugins = {n: importlib.import_module(n) for n in ["json"]}
print(list(plugins))
```

### Example 4: Practice

Write `load(path)` that imports a module from a file path.

---

## 8. Common mistakes

### Mistake 1: Using `__import__` directly.

### Mistake 2: Importing untrusted names (security risk).

### Mistake 3: Forgetting `package=` for relative names.

---

## 9. Edge cases

### 1. `import_module` returns the module itself (not the top package).

### 2. `reload` re-executes the module.

### 3. `find_spec` imports parent packages.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Import Internals | What it wraps |
| Lazy Imports | Delay loading |
| sys.modules | Cache |
| Package Distribution Basics | Resources and metadata |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can import modules dynamically.
- [ ] I can load modules from file paths.
