---
title: "Version Management"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**Version management means numbering releases consistently and keeping the number in one place.**

```python
from importlib.metadata import version
v = version("pip")
print(v.count(".") >= 1)
parts = tuple(int(p) for p in "2.4.1".split("."))
print(parts, parts > (2, 3, 9))
```

```text
True
(2, 4, 1) True
```

---

## 2. Why does it exist?
Compare versions as tuples of numbers, not strings (`"10" < "9"` is true as text!). The `packaging.version.Version` class understands pre-releases (`1.0rc1`).

---

## 4. How does it work?
Single source of truth: use `hatch-vcs`, `setuptools-scm`, or `dynamic = ["version"]` with the version defined in one file. Tag releases in git (`v1.2.0`).
> 💡 **Tip:** tag each release in git so you can find the exact code later.

---

## 8. Common mistakes
### Mistake 1: Comparing versions as strings
`"1.10" < "1.9"` is `True`.

---

## 10. Related concepts
- Semantic Versioning
- Package Metadata
- PyPI

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
