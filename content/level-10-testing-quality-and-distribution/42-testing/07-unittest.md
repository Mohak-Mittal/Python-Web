---
title: "unittest"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**`unittest` is the testing framework built into Python: test classes, assertions, fixtures and a runner.**

```python
import unittest, io

class TestMath(unittest.TestCase):
    def test_add(self): self.assertEqual(1 + 1, 2)
    def test_div(self):
        with self.assertRaises(ZeroDivisionError):
            1 / 0

res = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestMath))
print(res.testsRun, res.wasSuccessful())
```

```text
2 True
```
```bash
python -m unittest                # discover and run
python -m unittest -v tests.test_math
```

---

## 2. Why does it exist?
No installation needed. Methods starting with `test` run automatically; each runs in a fresh instance.

---

## 4. How does it work?
Use `-k pattern` to pick tests, `-f` to stop at first failure, and `python -m unittest discover -s tests`.
> 💡 **Tip:** pytest can run unittest tests unchanged.

---

## 8. Common mistakes
### Mistake 1: A test method name that doesn't start with `test`
It is silently skipped.

---

## 10. Related concepts
- Test Cases
- Test Fixtures
- pytest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
