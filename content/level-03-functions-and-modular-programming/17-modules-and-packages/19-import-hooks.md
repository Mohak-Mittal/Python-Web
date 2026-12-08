---
title: "Import Hooks"
type: python-concept
level: 3
topic: 17
tags: [import-hooks]
---

## 1. What is it?

**Import hooks let you customise how Python finds and loads modules, for example to import from a database, a zip file or a remote source.**

```python
import sys
print(sys.meta_path)
print(sys.path_hooks)
```

---

## 2. Why does it exist?

The import system is extensible: tools, frameworks and testing libraries change import behaviour through hooks.

---

## 3. When should I use it?

Rarely needed in everyday code. Used by test tools, plugin systems and tools that load code in special ways.

---

## 4. How does it work?

### The main lists

| Hook list | Purpose |
|---|---|
| `sys.meta_path` | **Finders** asked first for every import |
| `sys.path_hooks` | Create importers for entries in `sys.path` |
| `sys.path_importer_cache` | Cache of path entry importers |

### A finder and loader

```python
import sys
import importlib.abc
import importlib.util

class DictLoader(importlib.abc.Loader):
    def __init__(self, source):
        self.source = source
    def create_module(self, spec):
        return None
    def exec_module(self, module):
        exec(self.source, module.__dict__)

class DictFinder(importlib.abc.MetaPathFinder):
    sources = {"hello_mod": "def hi(): return 'hi from dict'"}
    def find_spec(self, name, path, target=None):
        if name in self.sources:
            return importlib.util.spec_from_loader(name, DictLoader(self.sources[name]))
        return None

sys.meta_path.insert(0, DictFinder())
import hello_mod
print(hello_mod.hi())
```

### Steps of an import

1. Check `sys.modules`.
2. Ask each **finder** in `sys.meta_path` for a **spec**.
3. Use the spec's **loader** to create and execute the module.

### Safety

Hooks run for every import; mistakes affect the whole program.

---

## 5. Syntax and rules

```text
sys.meta_path   sys.path_hooks
find_spec(name, path, target)
create_module(spec)   exec_module(module)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Look at finders

```python
import sys
print([type(f).__name__ for f in sys.meta_path])
```

### Example 2: Dictionary loader

```python
# see the DictFinder above
```

### Example 3: Spec lookup

```python
import importlib.util
print(importlib.util.find_spec("json").loader.__class__.__name__)
```

### Example 4: Practice

Write a finder that serves one module from a string.

---

## 8. Common mistakes

### Mistake 1: Forgetting to remove test hooks.

### Mistake 2: Hooks that slow every import.

### Mistake 3: Using hooks when a simple package would do.

---

## 9. Edge cases

### 1. Meta path finders run before path-based ones.

### 2. Specs describe how to load a module.

### 3. Zip imports use hooks too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Import Internals | The steps |
| importlib | The API |
| sys.modules | Cache |
| Module Caching | Why finders are skipped |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand what import hooks are.
- [ ] I can inspect `sys.meta_path`.
