---
title: "Build Backends"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**A build backend is the tool that turns your source into a wheel or sdist: setuptools, hatchling, flit, poetry-core, maturin and others.**

```toml
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
```

---

## 2. Why does it exist?
Frontends (`pip`, `build`) read `pyproject.toml`, install the requirements, then call the backend's standard hooks. You can swap backends without changing your code.

---

## 4. How does it work?
Choose: `setuptools` (most compatible, supports C extensions), `hatchling` or `flit-core` (simple pure Python), `poetry-core` (Poetry), `maturin` (Rust), `scikit-build-core` (CMake).
> 💡 **Tip:** pure-Python projects do well with hatchling or flit.

---

## 8. Common mistakes
### Mistake 1: Mixing frontend and backend
`pip` is a frontend; setuptools is a backend.

---

## 10. Related concepts
- pyproject.toml
- setuptools
- build

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
