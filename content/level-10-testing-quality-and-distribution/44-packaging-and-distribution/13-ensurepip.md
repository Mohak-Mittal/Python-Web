---
title: "ensurepip"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**`ensurepip` installs `pip` into a Python that doesn't have it.**

```bash
python -m ensurepip --upgrade
python -m pip --version
```
```python
import ensurepip
print(ensurepip.version())
```

```text
26.2.2
```

---

## 2. Why does it exist?
`venv` calls it for you when creating environments. Some Linux distributions remove it and ask you to install `python3-venv` or `python3-pip` with the system package manager.

---

## 4. How does it work?
It bundles a specific pip wheel inside the standard library, so it works offline. Upgrade pip afterwards with `pip install -U pip`.
> 💡 **Tip:** if `python -m venv` fails on Debian/Ubuntu, install `python3-venv`.

---

## 8. Common mistakes
### Mistake 1: Reinstalling pip with an unrelated tool
Use `ensurepip` for a clean bootstrap.

---

## 10. Related concepts
- pip
- venv
- Python Packages

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
