---
title: "Doctests"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Doctests are examples inside docstrings that `doctest` runs and compares with the written output.**

```python
import doctest

def double(x):
    """Return twice x.

    >>> double(4)
    8
    >>> double("ab")
    'abab'
    """
    return x * 2

print(doctest.testmod())
```

```text
TestResults(failed=0, attempted=2)
```

---

## 2. Why does it exist?
They keep docs accurate and give quick tests for small functions. Run `python -m doctest -v module.py`.

---

## 4. How does it work?
Output must match exactly. Use `# doctest: +ELLIPSIS` or `+NORMALIZE_WHITESPACE` for flexibility. Avoid examples whose output changes (dates, object addresses).
> 💡 **Tip:** doctests are documentation first, tests second.

---

## 8. Common mistakes
### Mistake 1: Putting large test logic in docstrings
Use a real test file.

---

## 10. Related concepts
- unittest
- Test Cases
- Unit Testing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
