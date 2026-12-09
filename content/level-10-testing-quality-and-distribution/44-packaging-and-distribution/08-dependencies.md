---
title: "Dependencies"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**Dependencies are the other packages your project needs; declare them with version ranges.**

```toml
[project]
dependencies = [
  "requests>=2.31,<3",
  "rich",
  "tomli>=2; python_version < '3.11'",
]

[project.optional-dependencies]
dev = ["pytest", "ruff"]
docs = ["mkdocs"]
```
```bash
pip install -e ".[dev]"
```

---

## 2. Why does it exist?
Use ranges, not exact versions, in libraries so they stay compatible with other packages. Environment markers (`; python_version < '3.11'`) add conditions.

---

## 4. How does it work?
Optional groups ("extras") let users choose features: `pip install mytool[docs]`. Applications can pin exact versions in a lock file.
> ⚠️ **Watch out:** over-tight pins in a library cause dependency conflicts for its users.

---

## 8. Common mistakes
### Mistake 1: Pinning exact versions in a library
`requests==2.31.0` blocks everyone else.

---

## 10. Related concepts
- Dependency Conflicts
- Lock Files
- pip

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
