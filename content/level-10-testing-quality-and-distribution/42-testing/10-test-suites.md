---
title: "Test Suites"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**A test suite is a collection of test cases or modules run together.**

```python
import unittest, io

class A(unittest.TestCase):
    def test_1(self): self.assertTrue(True)
class B(unittest.TestCase):
    def test_2(self): self.assertEqual(2 * 2, 4)

loader = unittest.defaultTestLoader
suite = unittest.TestSuite([loader.loadTestsFromTestCase(A), loader.loadTestsFromTestCase(B)])
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print(suite.countTestCases(), res.wasSuccessful())
```

```text
2 True
```

---

## 2. Why does it exist?
Suites let you group tests, for example "fast" and "slow" sets. Usually discovery builds them for you.

---

## 4. How does it work?
You can nest suites. Mark expensive tests with `@unittest.skipIf` or a custom marker and run them separately.
> 💡 **Tip:** keep the fast suite under a few seconds so people actually run it.

---

## 8. Common mistakes
### Mistake 1: Never running the slow tests
Run them in CI at least.

---

## 10. Related concepts
- Test Discovery
- Test Fixtures
- Test Automation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
