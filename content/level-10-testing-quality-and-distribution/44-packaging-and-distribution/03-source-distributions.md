---
title: "Source Distributions"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**A source distribution (sdist) is a `.tar.gz` archive of your project's source, which pip can build on the user's machine.**

```bash
python -m build --sdist        # creates dist/mytool-1.0.0.tar.gz
tar tzf dist/mytool-1.0.0.tar.gz | head
```

---

## 2. Why does it exist?
It contains the source files, `pyproject.toml` and metadata. It's the fallback when no matching wheel exists, and is useful for packagers such as Linux distributions.

---

## 4. How does it work?
Installing from an sdist runs the build backend, so it needs the build tools (and a compiler if there is C code). Include data files with `MANIFEST.in` or backend settings.
> 🧠 **Remember:** sdist = source; wheel = ready to install.

---

## 8. Common mistakes
### Mistake 1: Forgetting data files
Check the archive with `tar tzf` before publishing.

---

## 10. Related concepts
- Wheels
- Build Backends
- build

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
