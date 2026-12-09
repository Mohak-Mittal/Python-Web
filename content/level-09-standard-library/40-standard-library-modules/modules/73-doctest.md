---
title: "doctest"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`doctest` runs the examples in docstrings and checks that they print what the docs claim.**

```python
import doctest

def add(a, b):
    """Add two numbers.

    >>> add(2, 3)
    5
    >>> add("a", "b")
    'ab'
    """
    return a + b

print(doctest.testmod())
```

```text
TestResults(failed=0, attempted=2)
```

---

## 2. Why does it exist?
It keeps documentation honest and gives simple tests for free. Run with `python -m doctest -v file.py`.

---

## 4. How does it work?
Output must match exactly, including spacing. Use `# doctest: +ELLIPSIS` for flexible output. Best for small examples; use `unittest` or `pytest` for larger suites.
> 💡 **Tip:** put examples in docstrings so users can copy them.

---

## 8. Common mistakes
### Mistake 1: Examples with changing output
Dates and addresses make doctests flaky.

---

## 10. Related concepts
- unittest
- Testing
- Debugging

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
