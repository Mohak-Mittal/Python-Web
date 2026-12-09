---
title: "Entry Points"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**Entry points register commands and plugins by name in package metadata, so tools can discover them.**

```toml
[project.scripts]
mytool = "mytool.cli:main"          # creates a `mytool` command

[project.entry-points."mytool.plugins"]
csv = "mytool_csv:Plugin"
```
```python
from importlib.metadata import entry_points
eps = entry_points(group="console_scripts")
print(len(list(eps)) >= 0)
```

```text
True
```

---

## 2. Why does it exist?
`project.scripts` makes pip create an executable that calls your function: no `python file.py` needed. Plugin groups let other packages extend your program.

---

## 4. How does it work?
Load a plugin with `ep.load()`. `pytest` plugins, `flask` commands and many tools use entry points.
> 💡 **Tip:** `main()` should return an exit code or call `sys.exit`.

---

## 8. Common mistakes
### Mistake 1: Forgetting to reinstall after editing entry points
Metadata is written at install time.

---

## 10. Related concepts
- pyproject.toml
- Package Metadata
- argparse

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
