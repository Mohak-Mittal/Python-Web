---
title: "Ruff Type Checking"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Ruff is a very fast linter and formatter; it does not do full type checking, but it enforces typing-related style rules.**

```bash
pip install ruff
ruff check .
```

---

## 2. Why does it exist?
Ruff catches issues such as outdated `typing.List` imports, unused imports and some annotation misuse. It is not a replacement for mypy or pyright.

---

## 4. How does it work?
Enable rule groups in `pyproject.toml` (for example `UP` for modernizing syntax, `ANN` for missing annotations, `TCH` for type-only imports). Run it alongside a real type checker.
> ⚠️ **Watch out:** a clean Ruff run does not mean your types are correct.

---

## 8. Common mistakes
### Mistake 1: Treating Ruff as a type checker
It does not infer or compare types across your program.

---

## 10. Related concepts
- Mypy
- Pyright
- Static Type Checking

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
