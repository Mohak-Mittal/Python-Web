---
title: "Testing Fundamentals"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**A test is code that runs your code and checks the result, so you find out about breakage in seconds instead of weeks.**

```python
def add(a, b): return a + b

assert add(2, 3) == 5
assert add(-1, 1) == 0
print("all checks passed")
```

```text
all checks passed
```

---

## 2. Why does it exist?
Tests give confidence to change code (refactoring), document behavior and catch regressions. A good test is small, fast, repeatable and independent.

---

## 4. How does it work?
Follow "Arrange, Act, Assert": set up inputs, call the code, check the outcome. Test normal cases, edge cases (empty, zero, huge) and error cases.
> 🧠 **Remember:** a test that never fails proves nothing; watch it fail once.

---

## 8. Common mistakes
### Mistake 1: Tests that depend on each other
Each test must set up its own data.

---

## 10. Related concepts
- Unit Testing
- unittest
- pytest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
