---
title: "Test Discovery"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Test discovery finds test files and functions automatically by naming convention.**

```bash
python -m unittest discover -s tests -p "test_*.py"
pytest                      # finds test_*.py or *_test.py, test_* functions
```
```text
project/
  src/app.py
  tests/
    test_app.py
```

---

## 2. Why does it exist?
You don't list tests by hand. Files named `test_*.py`, classes named `Test*`, and functions named `test_*` are picked up.

---

## 4. How does it work?
Tests need to be importable: keep a `tests` folder and install your package in editable mode (`pip install -e .`) so imports work the same as for users.
> 💡 **Tip:** use `-k expression` in pytest to run a subset.

---

## 8. Common mistakes
### Mistake 1: A test file named `app_test_1.py`
It doesn't match the default patterns.

---

## 10. Related concepts
- Test Suites
- pytest
- unittest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
