---
title: "pytest"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**`pytest` is the most popular third-party test framework: plain `assert` statements, fixtures and plugins.**

```python
# test_calc.py
import pytest

def add(a, b): return a + b

def test_add():
    assert add(2, 3) == 5

def test_error():
    with pytest.raises(TypeError):
        add("a", 1)

@pytest.fixture
def numbers():
    return [1, 2, 3]

def test_sum(numbers):
    assert sum(numbers) == 6
```
```bash
pip install pytest
pytest -q            # run quietly
pytest -k add -x     # select by name, stop at first failure
```

---

## 2. Why does it exist?
Less boilerplate than `unittest`, clear failure output, parametrization, fixtures with scopes, and plugins like `pytest-cov` and `pytest-mock`.

---

## 4. How does it work?
`conftest.py` shares fixtures across files. `tmp_path` gives a temporary folder; `monkeypatch` changes attributes and environment variables safely.
> 💡 **Tip:** start with plain functions and `assert`; add fixtures when setup repeats.

---

## 8. Common mistakes
### Mistake 1: Putting tests in a file that doesn't match `test_*.py`
pytest won't collect it.

---

## 10. Related concepts
- unittest
- Test Discovery
- Parametrized Testing Concepts

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
