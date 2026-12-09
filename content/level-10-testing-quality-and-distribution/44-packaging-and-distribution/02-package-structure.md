---
title: "Package Structure"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**A standard project layout keeps source, tests and metadata separate.**

```text
mytool/
  pyproject.toml
  README.md
  LICENSE
  src/
    mytool/
      __init__.py
      core.py
      cli.py
  tests/
    test_core.py
```

---

## 2. Why does it exist?
The `src/` layout stops you from accidentally importing the local folder instead of the installed package, which catches packaging mistakes early.

---

## 4. How does it work?
`__init__.py` can expose the public API (`from .core import run`) and set `__version__`. Keep tests outside the package so they aren't shipped.
> 💡 **Tip:** install in editable mode (`pip install -e .`) while developing.

---

## 8. Common mistakes
### Mistake 1: Putting tests inside the package
They get shipped to every user.

---

## 10. Related concepts
- Python Packages
- pyproject.toml
- Editable Installations

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
