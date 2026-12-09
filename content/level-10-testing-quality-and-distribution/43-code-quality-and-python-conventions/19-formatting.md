---
title: "Formatting"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**An auto-formatter rewrites your code into one consistent style, ending style debates.**

```bash
pip install black
black .                 # reformat files
black --check .         # CI: fail if not formatted
ruff format .           # fast alternative
```

---

## 2. Why does it exist?
Teams save review time because nobody argues about quotes or line breaks. The formatter's output is the style.

---

## 4. How does it work?
Configure line length in `pyproject.toml` (`[tool.black] line-length = 88`). Use `isort` or ruff's import sorting for import order.
> 💡 **Tip:** run the formatter on save, and check formatting in CI.

---

## 8. Common mistakes
### Mistake 1: Mixing formatters
Pick one tool for a project.

---

## 10. Related concepts
- Linting
- PEP 8
- Code Review

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
