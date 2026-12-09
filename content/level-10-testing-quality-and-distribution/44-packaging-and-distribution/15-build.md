---
title: "build"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**`build` is the standard tool to create sdist and wheel files from a project.**

```bash
python -m pip install build
python -m build            # creates dist/*.tar.gz and dist/*.whl
ls dist/
```

---

## 2. Why does it exist?
It creates an isolated environment, installs the backend from `[build-system]` and calls it, so the result doesn't depend on whatever is in your own environment.

---

## 4. How does it work?
Options: `--sdist`, `--wheel`, `--outdir`. Check results with `twine check dist/*` before uploading.
> 💡 **Tip:** build in CI from a clean checkout for reproducible releases.

---

## 8. Common mistakes
### Mistake 1: Building from a dirty working tree
Untracked files may end up in the package.

---

## 10. Related concepts
- wheel
- twine
- Publishing Packages

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
