---
title: "setuptools"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**`setuptools` is the long-standing build backend that supports pure-Python packages and C extensions.**

```toml
[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[tool.setuptools.packages.find]
where = ["src"]
```
```python
# setup.py, only needed for C extensions
from setuptools import setup, Extension
setup(ext_modules=[Extension("mytool._speed", ["src/speed.c"])])
```

---

## 2. Why does it exist?
It finds packages, includes data files and builds extensions. Most legacy projects use `setup.py`, but metadata now belongs in `pyproject.toml`.

---

## 4. How does it work?
Avoid calling `python setup.py install` or `setup.py sdist` directly: use `pip` and `python -m build`.
> 🧠 **Remember:** don't run `setup.py` commands directly any more.

---

## 8. Common mistakes
### Mistake 1: `python setup.py install`
Deprecated; use `pip install .`.

---

## 10. Related concepts
- Build Backends
- build
- Wheels

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
