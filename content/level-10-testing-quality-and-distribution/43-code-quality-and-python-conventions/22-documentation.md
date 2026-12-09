---
title: "Documentation"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Documentation explains what code is for and how to use it: docstrings, a README, examples and API docs.**

```python
def mean(values):
    """Return the arithmetic mean of ``values``.

    Raises:
        ValueError: if ``values`` is empty.

    >>> mean([1, 2, 3])
    2.0
    """
    if not values:
        raise ValueError("values must not be empty")
    return sum(values) / len(values)

import doctest
print(doctest.run_docstring_examples(mean, {"mean": mean}) is None)
```

```text
True
```

---

## 2. Why does it exist?
Good docs answer: What is it? How do I install it? How do I use it? What can go wrong? A README with a quick-start example is the most important page.

---

## 4. How does it work?
Tools: docstrings + `pydoc`, Sphinx or MkDocs for sites, doctests for checked examples. Document *why*, not what the code obviously does.
> 💡 **Tip:** comments explain why; code shows what.

---

## 8. Common mistakes
### Mistake 1: Outdated docs
Wrong documentation is worse than none; test your examples.

---

## 10. Related concepts
- PEP 257
- Doctests
- Code Review

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
