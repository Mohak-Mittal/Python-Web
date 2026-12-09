---
title: "Import Package versus Distribution"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**The import package is the name you write after `import`; the distribution is the name you write after `pip install`. They may differ.**

```python
from importlib.metadata import packages_distributions
mapping = packages_distributions()
print(isinstance(mapping, dict))
print(mapping.get("pip"))
```

```text
True
['pip', 'pip']
```
```text
pip install pillow      ->  import PIL
pip install scikit-learn ->  import sklearn
pip install beautifulsoup4 -> import bs4
```

---

## 2. Why does it exist?
A distribution can provide several import packages, and different distributions must not provide the same one.

---

## 4. How does it work?
`importlib.metadata.packages_distributions()` maps import names to distributions, which is handy for generating requirements from imports.
> 💡 **Tip:** use dashes in distribution names, underscores in import names.

---

## 8. Common mistakes
### Mistake 1: `pip install PIL`
The distribution is `pillow`.

---

## 10. Related concepts
- Python Packages
- PyPI
- Package Metadata

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
