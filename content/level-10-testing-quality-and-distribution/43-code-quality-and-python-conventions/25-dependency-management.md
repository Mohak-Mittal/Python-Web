---
title: "Dependency Management"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Dependency management means choosing, pinning and updating the third-party packages your project relies on.**

```bash
python -m venv .venv
source .venv/bin/activate
pip install requests==2.32.3
pip freeze > requirements.txt
pip install -r requirements.txt
```
```toml
# pyproject.toml
[project]
dependencies = ["requests>=2.31,<3"]
```

---

## 2. Why does it exist?
Use one virtual environment per project. Declare *what you need* (ranges) in `pyproject.toml`, and *what you tested with* (exact pins) in a lock file.

---

## 4. How does it work?
Tools: `pip-tools`, `uv`, `poetry`, `pdm`. Scan for known vulnerabilities with `pip-audit`, and update regularly in small steps.
> ⚠️ **Watch out:** unpinned dependencies can break your build overnight.

---

## 8. Common mistakes
### Mistake 1: Installing into the system Python
Always use a virtual environment.

---

## 10. Related concepts
- venv
- Lock Files
- Dependency Vulnerabilities

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
