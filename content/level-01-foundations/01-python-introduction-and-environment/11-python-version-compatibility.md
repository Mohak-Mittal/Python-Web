---
title: "Python Version Compatibility"
type: python-concept
level: 1
topic: 1
tags: [python-version-compatibility]
---

## 1. What is it?

**Python version compatibility means whether code written for one Python version will work on another version.**

There are two directions:

- **Backward compatibility:** old code still works on a newer Python.
- **Forward compatibility:** new code works on an older Python.

Python tries hard to keep backward compatibility within Python 3, but it is not perfect. Over a few releases, old features are first marked *deprecated* (a warning) and later removed.

---

## 2. Why does it exist?

Teams and projects do not upgrade at the same time. A library might need to support Python 3.9 through 3.14 together.

If code uses a feature that only exists in a newer version, it will break on older machines. Knowing compatibility rules prevents surprise failures.

---

## 3. When should I use it?

Think about compatibility when you:

- Upgrade Python.
- Publish a library that other people install.
- Share a script with a friend who uses an older version.
- Read a tutorial written years ago.

---

## 4. How does it work?

### New features appear in certain versions

| Feature | Added in |
|---|---|
| f-strings | 3.6 |
| Walrus operator `:=` | 3.8 |
| Dict merge `\|` | 3.9 |
| `match` statement | 3.10 |
| `X \| Y` type hints | 3.10 |

Code using these will fail on older versions with a `SyntaxError`.

### Deprecation warnings

Run Python with warnings turned on:

```text
python -W default my_script.py
```

Python will tell you when you use a feature that is going away.

### Writing code that works on many versions

```python
import sys

if sys.version_info >= (3, 9):
    result = {"a": 1} | {"b": 2}
else:
    result = {**{"a": 1}, **{"b": 2}}

print(result)
```

---

## 5. Syntax and rules

In packaging files you state the versions you support. For example in `pyproject.toml`:

```text
[project]
requires-python = ">=3.9"
```

Rules:

1. Use a clear minimum version.
2. Test on every version you claim to support.
3. Read the "What's New" page for each Python release.

---

## 6. Parameters and return values

Not applicable. Compatibility is a concept, not a function.

---

## 7. My practical examples

### Example 1: A guard for an unsupported version

```python
import sys

MIN_VERSION = (3, 9)

if sys.version_info < MIN_VERSION:
    raise RuntimeError("Python 3.9 or newer is required")

print("Compatible!")
```

### Example 2: Feature check without version numbers

```python
try:
    from functools import cache
except ImportError:
    from functools import lru_cache
    cache = lru_cache(maxsize=None)

print("cache is ready")
```

### Example 3: See deprecation warnings

```python
import warnings

warnings.warn("old_function is deprecated", DeprecationWarning)
```

### Example 4: Practice

Write one short program that uses an f-string and note the earliest Python version that can run it.

---

## 8. Common mistakes

### Mistake 1: Assuming new syntax runs everywhere

Using `match` on Python 3.9 raises a `SyntaxError`.

### Mistake 2: Ignoring deprecation warnings

They are early notices that the code will break later.

### Mistake 3: Not testing on older versions

A library that claims support for 3.8 should be tested on 3.8.

### Mistake 4: Pinning to a very old version forever

You lose security fixes and new tools.

---

## 9. Edge cases

### 1. Third-party packages have their own limits

Your Python may be fine but a package may not support it yet.

### 2. Standard library modules are removed over time

Some old modules were removed in newer releases.

### 3. Behaviour changes without syntax changes

Some functions behave slightly differently between versions even when the code still runs.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Backward compatibility | Old code works on new versions |
| Forward compatibility | New code works on old versions |
| Deprecation | A feature marked as going away |
| SyntaxError | Error for syntax the interpreter does not know |
| tox / CI | Tools that test on many Python versions |
| requires-python | Setting in packaging files |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain backward and forward compatibility.
- [ ] I can write a version check.
- [ ] I know where to find release notes.
