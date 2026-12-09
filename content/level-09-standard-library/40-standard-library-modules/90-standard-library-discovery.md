---
title: "Standard Library Discovery"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**You discover standard-library tools with `help()`, `dir()`, the docs and a quick look at module names.**

```python
import math
print([n for n in dir(math) if n.startswith("is")])
print(math.gcd.__doc__.splitlines()[0])
```

```text
['isclose', 'isfinite', 'isinf', 'isnan', 'isqrt']
Greatest Common Divisor.
```

---

## 2. Why does it exist?
When a task feels common (dates, CSV, paths, retries), a module likely exists. `dir(module)` lists names and `help(module.name)` prints their docs.

---

## 4. How does it work?
Search the Library Reference index, or run `python -m pydoc -k keyword` to search docstrings from a terminal.
> 💡 **Tip:** `python -m pydoc -b` opens browsable docs in your browser.

---

## 8. Common mistakes
### Mistake 1: Writing it yourself first
Most utilities (counting, grouping, paths, argument parsing) already exist.

---

## 10. Related concepts
- Standard Library Overview
- Python Official Library Documentation
- help()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
