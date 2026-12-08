---
title: "Package Distribution Basics"
type: python-concept
level: 3
topic: 17
tags: [package-distribution-basics]
---

## 1. What is it?

**Package distribution basics cover how to turn your package into something others can install: a `pyproject.toml` file, building with `build`, and uploading to PyPI.**

```text
mypkg/
├── pyproject.toml
├── README.md
└── src/
    └── mypkg/
        ├── __init__.py
        └── core.py
```

---

## 2. Why does it exist?

Sharing code properly lets teammates and the world install it with `pip install`, with correct dependencies and versions.

---

## 3. When should I use it?

Package your code when others (or other projects) need to install it, or when you want a clean, repeatable development setup.

---

## 4. How does it work?

### Minimal `pyproject.toml`

```toml
[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "mypkg"
version = "0.1.0"
description = "Short description"
readme = "README.md"
requires-python = ">=3.9"
dependencies = ["requests>=2.31"]

[project.scripts]
mytool = "mypkg.cli:main"
```

### Steps

```text
python -m pip install build twine
python -m build                      # creates dist/*.whl and dist/*.tar.gz
python -m twine check dist/*
python -m twine upload dist/*        # upload to PyPI
```

### Develop locally

```text
pip install -e .                     # editable install
```

### Versions

Use semantic versions: `MAJOR.MINOR.PATCH`.

### Layout choices

`src/` layout avoids accidentally importing the local folder instead of the installed package.

### Files to include

License, README, tests (optional), `py.typed` for typed packages.

### Test first

Upload to TestPyPI before the real index.

### Other tools

Poetry, Hatch, Flit, PDM and uv offer alternative workflows.

---

## 5. Syntax and rules

```text
pyproject.toml    python -m build    pip install -e .
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Install editable

```text
pip install -e .
```

### Example 2: Command-line entry

```text
[project.scripts]
greet = "mypkg.cli:main"
```

### Example 3: Check metadata

```python
from importlib.metadata import version
print(version("pip"))
```

### Example 4: Practice

Package a small module with a `pyproject.toml`, build it and install the wheel in a fresh virtual environment.

---

## 8. Common mistakes

### Mistake 1: Forgetting to list dependencies.

### Mistake 2: Using only `setup.py` (older style).

### Mistake 3: Not testing the built package.

---

## 9. Edge cases

### 1. Wheels (`.whl`) install faster than source distributions.

### 2. Version numbers must increase for each upload.

### 3. Package names must be unique on PyPI.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Packages | What you distribute |
| Virtual Environments (Level 01) | Test installs |
| requirements.txt (Level 01) | Dependencies |
| Level 10 - Testing, Quality and Distribution | Deeper coverage |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know the basic packaging workflow.
- [ ] I can build a wheel.
