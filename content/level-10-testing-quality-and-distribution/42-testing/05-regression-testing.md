---
title: "Regression Testing"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**A regression test makes sure something that worked before still works after a change.**

```python
def slugify(s): return "-".join(s.lower().split())

# bug report #12: "  Hello   World " produced "-hello---world-"
assert slugify("  Hello   World ") == "hello-world"
print("bug #12 stays fixed")
```

```text
bug #12 stays fixed
```

---

## 2. Why does it exist?
When you fix a bug, first write a test that fails because of it, then fix the code. The test guards against the bug returning.

---

## 4. How does it work?
Run the whole suite on every change (continuous integration) so regressions appear immediately.
> 💡 **Tip:** name regression tests after the bug or ticket number.

---

## 8. Common mistakes
### Mistake 1: Fixing a bug without a test
It will come back.

---

## 10. Related concepts
- Test Automation
- Unit Testing
- Test Coverage

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
