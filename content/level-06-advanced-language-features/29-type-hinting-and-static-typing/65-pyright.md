---
title: "Pyright"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Pyright is Microsoft's fast static type checker, also the engine behind Pylance in VS Code.**

```bash
pip install pyright
pyright src/
```

---

## 2. Why does it exist?
It is quick, strict about inference and has an excellent editor experience. Many teams run it in the editor and CI.

---

## 4. How does it work?
Configure with `pyrightconfig.json` or `[tool.pyright]` in `pyproject.toml`. Its modes range from `basic` to `strict`. Results can differ slightly from mypy.
> 🧠 **Remember:** pick one primary checker for the project to avoid conflicting advice.

---

## 8. Common mistakes
### Mistake 1: Mixing checkers' config without noticing differences
The same code may pass on one and fail on the other.

---

## 10. Related concepts
- Mypy
- Static Type Checking
- Ruff Type Checking

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
