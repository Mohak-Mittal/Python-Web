---
title: "Protected Naming"
type: python-concept
level: 5
topic: 22
tags: [protected-naming]
---

## 1. What is it?

**Protected naming means starting an attribute name with one underscore (`_name`). It tells other programmers: "this is internal; use it only inside the class or its subclasses."**

```python
class Account:
    def __init__(self, balance):
        self._balance = balance     # internal by convention

    def deposit(self, amt):
        self._balance += amt

a = Account(100)
a.deposit(50)
print(a._balance)       # works, but you are being warned
```

```text
150
```

---

## 2. Why does it exist?

Python trusts programmers ("we are all consenting adults"). The underscore is a simple, readable agreement that separates the public interface from internal details.

---

## 3. When should I use it?

Use `_name` for anything not meant to be part of the public API: helpers, caches, state that should change only through methods.

---

## 4. How does it work?

### Only a convention

Python does nothing to enforce it, with one exception: `from module import *` skips names that start with an underscore.

```python
class Base:
    def __init__(self):
        self._items = []
    def _validate(self, item):
        return item is not None
    def add(self, item):
        if self._validate(item):
            self._items.append(item)

class Child(Base):
    def add_many(self, items):
        for i in items:
            self.add(i)
        return len(self._items)         # subclass may use protected names

print(Child().add_many([1, None, 3]))
```

```text
2
```

### Public, protected, private

| Name | Meaning | Mangled? |
|---|---|---|
| `x` | public API | no |
| `_x` | internal / protected | no |
| `__x` | class-private | yes |

---

## 5. Syntax and rules

```python
self._value = 1
def _helper(self): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Public method, internal helper

```python
class Parser:
    def parse(self, text):
        return self._clean(text).split()
    def _clean(self, t):
        return t.strip().lower()

print(Parser().parse("  Hello World  "))
```

```text
['hello', 'world']
```

### Example 2: Import star respects it

```python
import sys, types
mod = types.ModuleType("demo_mod")
mod.public = 1
mod._internal = 2
sys.modules["demo_mod"] = mod
ns = {}
exec("from demo_mod import *", ns)
print(sorted(k for k in ns if not k.startswith("__")))
```

```text
['public']
```

### Example 3: Still accessible

```python
print(Parser()._clean("  X "))
```

```text
x
```

### Example 4: Practice

Take a class with public attributes and mark the ones that should not be touched by callers; replace direct use with methods.

---

## 8. Common mistakes

### Mistake 1: Treating `_x` as a lock.

Anyone can still read and write it. It is only a signal; code review and tests enforce it.

### Mistake 2: Using protected names from outside code.

`obj._cache` ties your code to the internals. When the class changes, your code breaks. Call public methods instead.

### Mistake 3: Marking everything protected.

If every name has an underscore, nothing is public and the class is hard to use. Decide on a small, clear API.

### Mistake 4: Using `_` and expecting mangling.

A single underscore does not rename anything; subclasses can clash with it.

---

## 9. Edge cases

### 1. `import *` skips underscore names.

Unless the module defines `__all__`, which overrides this rule.

### 2. A single `_` alone is a throwaway variable.

`for _ in range(3)` uses `_` as a name that is not needed.

### 3. Trailing underscore.

`class_`, `type_` avoid clashes with keywords; this is a different convention.

### 4. Documentation tools.

`help()` and tools like Sphinx usually hide underscore names from public docs.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Private Naming | Double underscore |
| Name Mangling | Renaming |
| Encapsulation | Design goal |
| Properties | Public access to private data |
| Modules and Packages | `__all__` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can mark internals with `_name` and keep a clean public API.
- [ ] I can explain the three naming levels.
