---
title: "wheel"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**The `wheel` package adds `bdist_wheel` support to setuptools and defines the wheel format tools.**

```bash
python -m pip install wheel
python -m pip wheel . -w wheelhouse/      # build wheels for a project and its deps
unzip -l dist/mytool-1.0.0-py3-none-any.whl
```

---

## 2. Why does it exist?
Modern setuptools builds wheels without needing `wheel` installed separately in most cases, but `pip wheel` is useful to prebuild everything for offline installs.

---

## 4. How does it work?
For compiled packages, `cibuildwheel` builds wheels for many platforms in CI, and `auditwheel` / `delocate` make Linux / macOS wheels portable.
> 💡 **Tip:** a `wheelhouse/` folder of wheels allows offline, repeatable installs.

---

## 8. Common mistakes
### Mistake 1: Publishing a Linux wheel built on your laptop
Use manylinux builds via `cibuildwheel`.

---

## 10. Related concepts
- Wheels
- build
- twine

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
