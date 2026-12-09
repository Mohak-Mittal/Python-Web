---
title: "Python Packages"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**A package is a folder of Python modules with an `__init__.py`, imported as a unit.**

```python
import json, os
print(type(json).__name__, os.path.basename(json.__file__))
print(json.__package__, hasattr(json, "__path__"))
```

```text
module __init__.py
json True
```

---

## 2. Why does it exist?
Packages let you group related modules (`json.decoder`, `json.encoder`) and avoid name clashes. In casual talk, "package" also means something you install from PyPI.

---

## 4. How does it work?
Two meanings: an *import package* (the folder you `import`) and a *distribution package* (the file you `pip install`). They can have different names, such as `pip install pillow` then `import PIL`.
> 🧠 **Remember:** the install name and the import name may differ.

---

## 8. Common mistakes
### Mistake 1: A folder without `__init__.py`
It works as a namespace package, but tools and tests may behave differently.

---

## 10. Related concepts
- Package Structure
- Import Package versus Distribution
- Modularity

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
