---
title: "Test Automation"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Test automation runs tests automatically, on every change, so problems are caught early.**

```yaml
# .github/workflows/tests.yml
name: tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: {python-version: "3.12"}
      - run: pip install -r requirements.txt pytest
      - run: pytest -q
```

---

## 2. Why does it exist?
This is continuous integration (CI). Every push runs the suite on a clean machine, which catches "works on my machine" problems.

---

## 4. How does it work?
Also automate linting and type checks (`ruff`, `mypy`), test several Python versions with a matrix, and run tests before merging with required checks.
> 🧠 **Remember:** tests that people have to remember to run won't be run.

---

## 8. Common mistakes
### Mistake 1: A slow, flaky suite
People start ignoring failures; fix or quarantine flaky tests.

---

## 10. Related concepts
- Regression Testing
- Test Coverage
- pytest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
