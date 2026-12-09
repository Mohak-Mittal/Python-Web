---
title: "Linting"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**A linter reads your code (without running it) and warns about likely bugs and style problems.**

```bash
pip install ruff
ruff check .            # find problems
ruff check . --fix      # fix what it can
```
```python
import os          # F401: imported but unused
def f(x=[]):       # B006: mutable default argument
    print(x)
```

---

## 2. Why does it exist?
It catches unused imports, undefined names, mutable defaults, bare `except`, shadowed built-ins and more. Run it in your editor and in CI.

---

## 4. How does it work?
Popular tools: `ruff` (very fast, replaces many), `flake8`, `pylint`. Configure rules in `pyproject.toml` and silence a line with `# noqa: CODE` sparingly.
> 💡 **Tip:** fix warnings instead of silencing them.

---

## 8. Common mistakes
### Mistake 1: Blanket `# noqa`
Specify the rule you're ignoring.

---

## 10. Related concepts
- Formatting
- Static Analysis
- PEP 8

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
