---
title: "Modularity"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Modularity means splitting code into focused modules and packages with clear interfaces.**

```text
shop/
  __init__.py
  cart.py       # cart logic
  pricing.py    # discounts and tax
  storage.py    # database access
  cli.py        # command-line interface
```
```python
import types
pricing = types.ModuleType("pricing")
exec("def tax(p): return round(p * 1.2, 2)\n__all__ = ['tax']", pricing.__dict__)
print(pricing.tax(10), pricing.__all__)
```

```text
12.0 ['tax']
```

---

## 2. Why does it exist?
Small modules are easier to understand, test and reuse. Each should have a single purpose and a short public interface (`__all__`).

---

## 4. How does it work?
Avoid circular imports by moving shared pieces into a lower-level module. Keep internal helpers private with leading underscores.
> 💡 **Tip:** if a file needs a table of contents, split it.

---

## 8. Common mistakes
### Mistake 1: A 3000-line `utils.py`
Group by purpose, not "misc".

---

## 10. Related concepts
- Separation of Concerns
- Python Packages
- Package Structure

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
