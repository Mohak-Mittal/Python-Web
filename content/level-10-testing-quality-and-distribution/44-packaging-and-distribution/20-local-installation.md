---
title: "Local Installation"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**You can install a package from a local folder or file: `pip install .` or `pip install path/to/file.whl`.**

```bash
pip install .                          # install the project in the current folder
pip install ./dist/mytool-1.0.0-py3-none-any.whl
pip install git+https://github.com/user/repo.git
pip install "mytool @ file:///home/me/mytool"
```

---

## 2. Why does it exist?
Great for testing a build exactly as users will get it, or for installing private code that isn't on PyPI.

---

## 4. How does it work?
Installing from a folder builds the project first. Git URLs can include `@branch_or_tag`. Use `--force-reinstall` to replace an existing install.
> 💡 **Tip:** test with `pip install .` (not `-e`) before releasing.

---

## 8. Common mistakes
### Mistake 1: Testing only in editable mode
Missing files in the package won't show up.

---

## 10. Related concepts
- Editable Installations
- pip
- Package Structure

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
