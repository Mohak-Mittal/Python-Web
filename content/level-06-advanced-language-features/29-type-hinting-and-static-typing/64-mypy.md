---
title: "Mypy"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Mypy is the original static type checker for Python, run from the command line or CI.**

```bash
pip install mypy
mypy src/
mypy --strict src/
```

---

## 2. Why does it exist?
It is the reference-style checker, widely supported, with plugins and per-module config. It reads your hints and reports errors.

---

## 4. How does it work?
Configure it in `pyproject.toml` or `mypy.ini` (for example `strict = true`, `ignore_missing_imports`). Use `# type: ignore[code]` sparingly for known false positives.
> 💡 **Tip:** adopt gradually; enable strict mode per package.

---

## 8. Common mistakes
### Mistake 1: Turning on strict for a big untyped codebase at once
Start with a few modules.

---

## 10. Related concepts
- Pyright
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
