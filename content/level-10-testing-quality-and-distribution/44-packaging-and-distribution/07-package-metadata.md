---
title: "Package Metadata"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**Metadata describes a package: name, version, author, license, classifiers and requirements, so tools and PyPI can show and use it.**

```python
from importlib.metadata import metadata, version
print(version("pip") != "")
m = metadata("pip")
print(m["Name"], "Requires-Python" in m)
```

```text
True
pip True
```

---

## 2. Why does it exist?
Set it in the `[project]` table: `name`, `version`, `description`, `readme`, `license`, `authors`, `classifiers`, `keywords`, `urls`.

---

## 4. How does it work?
`importlib.metadata` reads metadata of installed packages at runtime, e.g. to show `--version`. Classifiers like `"Programming Language :: Python :: 3"` help users find your package.
> 💡 **Tip:** keep the version in one place (or read it from metadata) so they never disagree.

---

## 8. Common mistakes
### Mistake 1: A version string in three files
They will drift apart.

---

## 10. Related concepts
- Version Management
- pyproject.toml
- PyPI

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
