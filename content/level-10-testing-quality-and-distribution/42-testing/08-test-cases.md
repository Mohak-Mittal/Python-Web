---
title: "Test Cases"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**A test case is one scenario with one expected result; in `unittest`, it's a method of a `TestCase` subclass.**

```python
import unittest, io

def divide(a, b):
    if b == 0: raise ValueError("b must not be zero")
    return a / b

class TestDivide(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(divide(6, 3), 2)
    def test_negative(self):
        self.assertAlmostEqual(divide(-1, 3), -0.3333, places=3)
    def test_zero(self):
        with self.assertRaisesRegex(ValueError, "zero"):
            divide(1, 0)

res = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestDivide))
print(res.testsRun, res.wasSuccessful())
```

```text
3 True
```

---

## 2. Why does it exist?
Cover the normal path, boundaries and failures. Descriptive names (`test_zero_raises_value_error`) double as documentation.

---

## 4. How does it work?
`self.subTest(value=v)` runs the same test body for many inputs and reports each failure separately.
> 💡 **Tip:** one behavior per test.

---

## 8. Common mistakes
### Mistake 1: Many unrelated assertions in one test
When it fails, you can't tell which thing broke.

---

## 10. Related concepts
- Assertions
- Test Fixtures
- Parametrized Testing Concepts

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
