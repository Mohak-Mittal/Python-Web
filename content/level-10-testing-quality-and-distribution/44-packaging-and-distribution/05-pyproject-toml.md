---
title: "pyproject.toml"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**`pyproject.toml` is the standard file describing your project, its dependencies and its build system.**

```toml
[build-system]
requires = ["setuptools>=68", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "mytool"
version = "1.0.0"
description = "A small example tool"
readme = "README.md"
requires-python = ">=3.10"
dependencies = ["requests>=2.31"]

[project.scripts]
mytool = "mytool.cli:main"

[tool.ruff]
line-length = 100
```
```python
import tomllib
cfg = tomllib.loads('[project]\nname = "mytool"\nversion = "1.0.0"')
print(cfg["project"]["name"], cfg["project"]["version"])
```

```text
mytool 1.0.0
```

---

## 2. Why does it exist?
`[build-system]` says how to build; `[project]` holds metadata (PEP 621); `[tool.*]` sections hold settings for other tools (ruff, black, pytest, mypy).

---

## 4. How does it work?
It replaced `setup.py` and `setup.cfg` for most projects.
> 🧠 **Remember:** one file for metadata, build and tool config.

---

## 8. Common mistakes
### Mistake 1: Forgetting `[build-system]`
pip falls back to legacy behavior.

---

## 10. Related concepts
- Build Backends
- Package Metadata
- Dependencies

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
