---
title: "PyPI"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**PyPI, the Python Package Index, is the public repository where `pip install` finds packages.**

```bash
pip install requests          # downloads from https://pypi.org
pip index versions requests   # list available versions
pip install --index-url https://test.pypi.org/simple/ mypkg   # TestPyPI
```

---

## 2. Why does it exist?
Anyone can publish, so check a package's name, downloads, maintainers and repository before installing, and watch out for typosquatting (`reqeusts`).

---

## 4. How does it work?
Companies often run a private index (Artifactory, devpi) or mirror. `pip config` and `--extra-index-url` choose indexes (be careful: extra indexes can enable dependency-confusion attacks).
> ⚠️ **Watch out:** installing packages runs third-party code: pin versions and review what you add.

---

## 8. Common mistakes
### Mistake 1: Typing a package name from memory
Typosquats exist; copy from the project page.

---

## 10. Related concepts
- twine
- Publishing Packages
- Dependency Vulnerabilities

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
