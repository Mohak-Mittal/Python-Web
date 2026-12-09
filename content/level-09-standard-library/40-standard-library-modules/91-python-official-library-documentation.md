---
title: "Python Official Library Documentation"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The official Library Reference at docs.python.org lists every module, function and class with examples.**

```python
import json
print(json.__doc__.strip().splitlines()[0])
print(json.dumps.__doc__.splitlines()[0])
```

```text
JSON (JavaScript Object Notation) <https://json.org> is a subset of
Serialize ``obj`` to a JSON formatted ``str``.
```

---

## 2. Why does it exist?
It is the most reliable source, matched to each Python version (use the version selector). It also has a tutorial, a language reference, "What's New" pages and the HOWTOs.

---

## 4. How does it work?
Learn to read signatures: `name(a, b=1, /, *, c)`, notes like "New in 3.11" and "Changed in 3.12", and the "See also" links.
> 🧠 **Remember:** always check the version box in the top-left of the docs page.

---

## 8. Common mistakes
### Mistake 1: Reading docs for the wrong version
A function may not exist in your Python.

---

## 10. Related concepts
- Standard Library Overview
- Standard Library Discovery
- help()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
