---
title: "Editable Installations"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**An editable install links your source folder into the environment, so code changes take effect without reinstalling.**

```bash
pip install -e .
pip install -e ".[dev]"
```
```python
import sys
print(isinstance(sys.path, list))
```

```text
True
```

---

## 2. Why does it exist?
Perfect while developing: edit, run, repeat. It also makes `import mytool` work from anywhere, and the tests see your package as users would.

---

## 4. How does it work?
Behind the scenes pip installs a `.pth` file or an import hook pointing to your source. New files are usually picked up automatically, but entry points need a reinstall after changes in `pyproject.toml`.
> 💡 **Tip:** reinstall editable after you change dependencies or scripts.

---

## 8. Common mistakes
### Mistake 1: Editable installs in production
Install built wheels there.

---

## 10. Related concepts
- Local Installation
- pip
- venv

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
