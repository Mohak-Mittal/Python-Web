---
title: "Wheels"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**A wheel (`.whl`) is a pre-built package that pip installs by just unpacking it, which is fast and needs no compiler.**

```bash
python -m build --wheel                # dist/mytool-1.0.0-py3-none-any.whl
pip install dist/mytool-1.0.0-py3-none-any.whl
```
```python
name = "mytool-1.0.0-py3-none-any.whl"
dist, version, py, abi, plat = name[:-4].split("-")
print(dist, version, py, abi, plat)
```

```text
mytool 1.0.0 py3 none any
```

---

## 2. Why does it exist?
The filename encodes Python version, ABI and platform tags. Pure-Python projects get `py3-none-any`; projects with C code need one wheel per platform.

---

## 4. How does it work?
A wheel is just a zip file. Always upload both an sdist and wheels to PyPI.
> 💡 **Tip:** `pip download` and `unzip -l` let you peek inside any wheel.

---

## 8. Common mistakes
### Mistake 1: Uploading only an sdist
Users then need compilers for compiled packages.

---

## 10. Related concepts
- Source Distributions
- build
- twine

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
