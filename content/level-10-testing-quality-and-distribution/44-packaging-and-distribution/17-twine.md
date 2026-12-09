---
title: "twine"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**`twine` uploads your built packages to PyPI securely.**

```bash
python -m pip install twine
twine check dist/*                     # validates metadata and README rendering
twine upload --repository testpypi dist/*
twine upload dist/*
```

---

## 2. Why does it exist?
It checks the files and uploads over HTTPS. Use API tokens (not your password), and try TestPyPI first.

---

## 4. How does it work?
Better still, use **Trusted Publishing** from GitHub Actions: no long-lived tokens needed. `pypa/gh-action-pypi-publish` does it.
> ⚠️ **Watch out:** a released version number can never be reused on PyPI.

---

## 8. Common mistakes
### Mistake 1: Committing your PyPI token
Use CI secrets or Trusted Publishing.

---

## 10. Related concepts
- PyPI
- Publishing Packages
- build

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
