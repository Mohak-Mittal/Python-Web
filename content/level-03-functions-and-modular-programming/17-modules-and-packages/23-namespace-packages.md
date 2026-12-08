---
title: "Namespace Packages"
type: python-concept
level: 3
topic: 17
tags: [namespace-packages]
---

## 1. What is it?

**A namespace package is a package spread over several folders that has no `__init__.py`. Python merges the folders into one package (Python 3.3+).**

```text
site1/company/tools.py
site2/company/reports.py
```

```python
import company.tools
import company.reports       # both work if both site folders are on sys.path
```

---

## 2. Why does it exist?

Large organisations and plugin systems need to add modules to a shared package name from separate distributions.

---

## 3. When should I use it?

Use them for plugin-style or multi-distribution packages. For normal projects use regular packages with `__init__.py`.

---

## 4. How does it work?

### How it works

A folder without `__init__.py` found on `sys.path` becomes a **portion** of a namespace package. All portions with the same name are combined.

```python
import sys
sys.path[:0] = ["site1", "site2"]
import company
print(company.__path__)       # _NamespacePath([...both folders...])
```

### Differences from regular packages

| | Regular | Namespace |
|---|---|---|
| `__init__.py` | yes | no |
| Folders | one | many |
| `__file__` | set | `None` |
| Code at import | `__init__` runs | none |

### Pitfalls

- A forgotten `__init__.py` accidentally makes a namespace package.
- Tools may not detect the package without configuration (packaging: `find_namespace_packages`).

### Packaging

```python
# setup / pyproject
find_namespace_packages(include=["company.*"])
```

### Check

```python
import company
print(type(company.__path__).__name__)
```

---

## 5. Syntax and rules

```text
folder without __init__.py   (PEP 420)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Build two portions (concept)

```text
a/pkg/one.py
b/pkg/two.py
```

### Example 2: Inspect

```python
import importlib.util
spec = importlib.util.find_spec("json")
print(spec.submodule_search_locations)
```

### Example 3: Detect

```python
import importlib
mod = importlib.import_module("json")
print(getattr(mod, "__file__", None) is not None)
```

### Example 4: Practice

Create two folders with portions of the same namespace and import modules from both.

---

## 8. Common mistakes

### Mistake 1: Missing `__init__.py` by accident.

### Mistake 2: Expecting package-level code to run.

### Mistake 3: Packaging tools not including all portions.

---

## 9. Edge cases

### 1. Defined by PEP 420.

### 2. Can be nested.

### 3. `__path__` is a dynamic path object.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Packages | Regular packages |
| __init__.py | The marker |
| sys.path | Where portions are found |
| Package Distribution Basics | Packaging |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand namespace packages.
- [ ] I can spot accidental ones.
