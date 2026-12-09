---
title: "Static Analysis"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Static analysis examines code without running it: type checkers, linters and security scanners.**

```bash
pip install mypy bandit
mypy src/          # type errors
bandit -r src/     # common security issues
```
```python
def add(a: int, b: int) -> int:
    return a + b
add("1", 2)         # mypy: Argument 1 has incompatible type "str"
```

---

## 2. Why does it exist?
It finds whole classes of bugs before tests run. It can't prove everything, and it may report false positives.

---

## 4. How does it work?
Use several tools together: a linter (ruff), a type checker (mypy or pyright) and a security scanner (bandit). Add them to CI.
> 🧠 **Remember:** static = reading the code, dynamic = running it.

---

## 8. Common mistakes
### Mistake 1: Adding everything to a legacy codebase at once
Start with new code and tighten gradually.

---

## 10. Related concepts
- Linting
- Static Type Checking
- Complexity Analysis

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
