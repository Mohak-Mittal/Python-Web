---
title: "pip"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**`pip` installs Python packages from PyPI (and other sources).**

```bash
python -m pip install requests
python -m pip install "requests>=2.31,<3"
python -m pip install -r requirements.txt
python -m pip list --outdated
python -m pip uninstall requests
python -m pip show requests
```

---

## 2. Why does it exist?
Always use `python -m pip` so you're sure it matches the Python you run. Install inside a virtual environment to avoid breaking system tools.

---

## 4. How does it work?
Useful flags: `--upgrade`, `--user`, `--no-deps`, `-e` (editable), `--require-hashes`. `pip check` finds broken dependency sets; `pip freeze` lists exact versions.
> 💡 **Tip:** `python -m pip` beats a bare `pip` on systems with several Pythons.

---

## 8. Common mistakes
### Mistake 1: `sudo pip install`
It can damage the system's Python; use a venv.

---

## 10. Related concepts
- venv
- PyPI
- Lock Files

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
