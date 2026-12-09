---
title: "Test Coverage"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Test coverage measures which lines (or branches) of your code the tests actually run.**

```bash
pip install coverage
coverage run -m pytest
coverage report -m          # shows missing line numbers
coverage html               # browsable report
```
```python
def sign(n):
    if n > 0: return 1
    if n < 0: return -1
    return 0
print(sign(5))   # a test with only this call covers 1 of 3 return lines
```

```text
1
```

---

## 2. Why does it exist?
Low coverage reveals untested code; high coverage doesn't prove correctness, because lines can run without being checked.

---

## 4. How does it work?
Use branch coverage (`--branch`). Aim for meaningful tests on risky code rather than a number like 100%.
> 🧠 **Remember:** coverage tells you what is *not* tested, not what is tested well.

---

## 8. Common mistakes
### Mistake 1: Chasing 100%
You'll write low-value tests to hit lines.

---

## 10. Related concepts
- Test Cases
- Regression Testing
- Test Automation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
